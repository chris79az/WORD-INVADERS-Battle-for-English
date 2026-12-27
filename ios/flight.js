// The approved cockpit artwork is also the sprite sheet for the iPhone game.
// The polygons extract only the objects, leaving the sky free to move behind them.
window.iphoneFlight = {
  images: {
    'flight-capsule': 'assets/cockpit/word-capsule.png',
    'flight-ring': 'assets/cockpit/dock-ring.png',
    'flight-laser-orange': 'assets/cockpit/laser-orange.png',
    'flight-laser-cyan': 'assets/cockpit/laser-cyan.png',
    'flight-exhaust-orange': 'assets/cockpit/exhaust-orange.png',
    'flight-exhaust-cyan': 'assets/cockpit/exhaust-cyan.png'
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

  createScenery(scene, width) {
    const objects = [];
    for (const [arrival, side, hull, trim] of [
      [10, 1, 0x273b4d, 0x6096ae],
      [46, -1, 0x283244, 0x9e795c]
    ]) {
      const station = scene.add.graphics().setDepth(-2).setScale(-side, 1);
      station.fillStyle(hull).fillPoints([
        [0, -88], [23, -75], [53, -41], [64, -7], [47, 28],
        [57, 48], [29, 81], [0, 90]
      ].map(([x, y]) => ({ x, y })), true);
      station.lineStyle(3, trim).strokePoints([
        { x: 0, y: -84 }, { x: 23, y: -71 }, { x: 49, y: -38 },
        { x: 59, y: -8 }, { x: 43, y: 29 }, { x: 53, y: 49 },
        { x: 28, y: 77 }, { x: 0, y: 84 }
      ]);
      for (let rib = 0; rib < 5; rib++) {
        station.fillStyle(0x121e2c).fillRect(0, -44 + rib * 13, 30, 8);
        station.fillStyle(trim).fillRect(29, -43 + rib * 13, 12, 3);
      }
      objects.push({ object: station, x: side > 0 ? width : 0, arrival, speed: 59, extent: 92 });

      for (const [delay, gap, size] of [[-3, 54, 7], [0, 71, 8], [2, 29, 11], [4, 57, 10], [6, 39, 6]]) {
        const rock = scene.add.graphics().setDepth(-2);
        rock.fillStyle(hull).fillTriangle(-size, 0, -size / 4, -size, size, size / 3);
        rock.fillStyle(trim).fillTriangle(-size, 0, -size / 4, -size, size / 2, -size / 4);
        objects.push({
          object: rock, x: side > 0 ? width - gap : gap,
          arrival: arrival + delay, speed: 75 + size, extent: size
        });
      }
    }
    return objects;
  },

  moveScenery(objects, clock, top, height, period) {
    for (const { object, x, arrival, speed, extent } of objects) {
      const age = (clock + period - arrival) % period;
      const y = age * speed - extent;
      object.setVisible(y < height + extent).setPosition(x, y - top);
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
