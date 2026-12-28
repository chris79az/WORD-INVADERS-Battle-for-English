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
    'flight-wreckage': 'assets/cockpit/wreckage.webp',
    'sky-02': 'assets/cockpit/long-sky/02.webp',
    'sky-03': 'assets/cockpit/long-sky/03.webp',
    'sky-04': 'assets/cockpit/long-sky/04.webp',
    'sky-05': 'assets/cockpit/long-sky/05.webp',
    'sky-06': 'assets/cockpit/long-sky/06.webp',
    'sky-07': 'assets/cockpit/long-sky/07.webp',
    'sky-08': 'assets/cockpit/long-sky/08.webp',
    'sky-09': 'assets/cockpit/long-sky/09.webp',
    'sky-10': 'assets/cockpit/long-sky/10.webp',
    'sky-11': 'assets/cockpit/long-sky/11.webp',
    'sky-12': 'assets/cockpit/long-sky/12.webp'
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

  // Twelve distinct 540 × 750 textures form one cyclic 540 × 9000 strip.
  // Crossfades are baked into the artwork, including the last-to-first join.
  // Four pooled sprites scroll down at a constant speed, without mirroring.
  skyTileRatio: 750 / 540,
  skyTileCount: 12,
  skySpeed: 19,

  skyKey(index) {
    return index === 0 ? 'orbit' : 'sky-' + String(index + 1).padStart(2, '0');
  },

  skyStripLength(width) {
    return width * this.skyTileRatio * this.skyTileCount;
  },

  createSky(scene, orbit) {
    return [orbit, ...Array.from({length: 3}, () => scene.add.image(0, 0, 'orbit'))]
      .map(image => image.setDepth(-3));
  },

  moveSky(tiles, clock, top, height, width) {
    const segment = width * this.skyTileRatio;
    const length = this.skyStripLength(width);
    const local = ((-clock * this.skySpeed % length) + length) % length;
    let index = Math.min(this.skyTileCount - 1, Math.floor(local / segment));
    let cursor = index * segment - local;
    for (const image of tiles) {
      if (cursor > height + .5) { image.setVisible(false); continue; }
      const key = this.skyKey(index);
      if (image.texture.key !== key) image.setTexture(key);
      // Subpixel overlap prevents hairline seams on non-integer device scales.
      image.setDisplaySize(width + .6, segment + .6)
        .setPosition(width / 2, cursor + segment / 2 - top).setVisible(true);
      cursor += segment;
      index = (index + 1) % this.skyTileCount;
    }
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
