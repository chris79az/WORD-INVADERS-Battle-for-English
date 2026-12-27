// The approved cockpit artwork is also the sprite sheet for the iPhone game.
// The polygons extract only the objects, leaving the sky free to move behind them.
window.iphoneFlight = {
  images: {
    'flight-capsule': 'assets/cockpit/word-capsule.png',
    'flight-ring': 'assets/cockpit/dock-ring.png',
    'flight-laser-orange': 'assets/cockpit/laser-orange.png',
    'flight-laser-cyan': 'assets/cockpit/laser-cyan.png',
    'flight-exhaust-orange': 'assets/cockpit/exhaust-orange.png',
    'flight-exhaust-cyan': 'assets/cockpit/exhaust-cyan.png',
    'flight-capital': 'assets/cockpit/capital.webp',
    'flight-station': 'assets/cockpit/station.webp',
    'flight-explorer': 'assets/cockpit/explorer.webp',
    'flight-wreckage': 'assets/cockpit/wreckage.webp'
  },

  prepare(scene) {
    const sheet = scene.textures.get('flight-art').getSourceImage();
    function sprite(key, x, y, width, height, outline) {
      const texture = scene.textures.createCanvas(key, width, height);
      const ctx = texture.getContext();
      ctx.save();
      ctx.translate(-x, -y);
      ctx.beginPath();
      for (const [px, py] of outline) ctx.lineTo(px, py);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(sheet, 0, 0);
      ctx.restore();
      return texture;
    }

    const scout = sprite('flight-scout', 296, 1308, 260, 158, [
      [298,1456],[309,1432],[381,1369],[386,1366],[393,1377],[404,1361],
      [412,1321],[426,1310],[439,1315],[450,1361],[464,1377],[470,1364],
      [542,1428],[554,1457],[549,1462],[471,1431],[456,1445],[447,1448],
      [435,1464],[415,1464],[404,1448],[389,1444],[380,1432],[304,1462]
    ]);
    scout.refresh();
    // In the iPhone ship chooser, show the actual sprite used for the flight.
    const preview = document.querySelector('[data-ship="scout"] img');
    const previewImage = scout.getSourceImage();
    if (preview && typeof previewImage?.toDataURL === 'function') preview.src = previewImage.toDataURL('image/png');
    sprite('flight-enemy', 91, 500, 151, 70, [
      [92,553],[109,529],[131,514],[144,508],[153,514],[162,502],[174,502],
      [183,510],[199,508],[221,528],[240,551],[235,568],[215,548],[196,543],
      [181,552],[168,561],[150,551],[139,544],[114,550],[101,568]
    ]).refresh();
    // The new capsule art contains an empty glass panel. No painted rectangle.
    const capsule = scene.textures.get('flight-capsule');
    const source = capsule.getSourceImage();
    capsule.add('shell', 0, 0, 0, source.width, source.height);
  },

  sceneryPeriod: 108,

  // Three reusable tiles. Adjacent tiles mirror vertically, so their shared
  // edges carry exactly the same pixels. The scroll is independent of the
  // scenery cycle; resetting a prop never resets the sky.
  createSky(scene, orbit) {
    return [orbit, scene.add.image(0, 0, 'orbit'), scene.add.image(0, 0, 'orbit')]
      .map(image => image.setDepth(-3));
  },

  skyTileHeight(width, height) {
    return Math.max(width * 1.5, height * .54);
  },

  moveSky(tiles, clock, top, height, width) {
    const tileHeight = this.skyTileHeight(width, height);
    const scroll = clock * 7;
    const row = Math.floor(scroll / tileHeight);
    const offset = scroll - row * tileHeight;
    const displayWidth = Math.max(width + 1, tileHeight * 2 / 3);
    tiles.forEach((image, i) => {
      const lane = i - 1;
      image.setFlipY(Math.abs(row - lane) % 2 === 1)
        .setDisplaySize(displayWidth, tileHeight + .6)
        .setPosition(width / 2, offset + (lane + .5) * tileHeight - top);
    });
  },

  // Decorative props only: no collision bodies, no obstruction of gameplay.
  // Large slow ships pass on alternating edges; loose wreckage is faster.
  // Each object is recycled only beyond the visible screen and mirrored on
  // alternate cycles, so the flight has no full-screen cuts or obvious loop.
  createScenery(scene, width) {
    const entries = [
      ['capital', 'flight-capital', 2, .14, .59, 52, .78, -2],
      ['station', 'flight-station', 25, .88, .66, 35, .72, -2],
      ['explorer', 'flight-explorer', 59, .15, .55, 48, .82, -2],
      ['wreckage-a', 'flight-wreckage', 16, .91, .27, 85, .72, -1.7],
      ['wreckage-b', 'flight-wreckage', 45, .08, .23, 91, .68, -1.7],
      ['wreckage-c', 'flight-wreckage', 83, .87, .43, 74, .82, -1.7],
      ['wreckage-d', 'flight-wreckage', 95, .09, .20, 92, .68, -1.7]
    ];
    return entries.map(([id, key, arrival, lane, size, speed, opacity, depth]) => {
      const object = scene.add.image(0, 0, key).setDepth(depth).setAlpha(opacity);
      const w = width * size, h = w * object.height / object.width;
      object.setDisplaySize(w, h).setVisible(false);
      return { id, object, x: width * lane, arrival, speed, extent: h / 2 + 3 };
    });
  },

  moveScenery(objects, clock, top, height, width) {
    const period = this.sceneryPeriod;
    for (const { object, x, arrival, speed, extent } of objects) {
      const cycle = Math.floor((clock - arrival) / period);
      const age = clock - arrival - cycle * period;
      const y = age * speed - extent;
      const mirrored = Math.abs(cycle) % 2 === 1;
      object.setFlipX(mirrored)
        .setVisible(y < height + extent)
        .setPosition(mirrored ? width - x : x, y - top);
    }
  },

  // Match the lower diagonal struts in cockpit.css. Keep the whole player
  // sprite inside the visible windshield even in the bottom corners.
  sideInset(y, halfHeight, width, height) {
    const supportHeight = width * (26.87 - 16.2) / 100;
    const depth = Math.max(0, Math.min(1, (y + halfHeight - (height - supportHeight)) / supportHeight));
    return width * .15 * depth;
  },

  // A full-screen camera looks through the cockpit. Gameplay coordinates start
  // immediately below the instruments and end at the radar.
  viewport(canvas, width) {
    const screen = canvas.getBoundingClientRect();
    const field = canvas.parentElement.getBoundingClientRect();
    const units = width / screen.width;
    return {
      top: (field.top - screen.top) * units,
      height: field.height * units,
      fullHeight: screen.height * units
    };
  }
};
