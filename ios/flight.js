// The approved cockpit artwork is also the sprite sheet for the iPhone game.
// The polygons extract only the objects, leaving the sky free to move behind them.
window.iphoneFlight = {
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

    sprite('flight-scout', 296, 1308, 260, 158, [
      [298,1456],[309,1432],[381,1369],[386,1366],[393,1377],[404,1361],
      [412,1321],[426,1310],[439,1315],[450,1361],[464,1377],[470,1364],
      [542,1428],[554,1457],[549,1462],[471,1431],[456,1445],[447,1448],
      [435,1464],[415,1464],[404,1448],[389,1444],[380,1432],[304,1462]
    ]).refresh();
    sprite('flight-enemy', 91, 500, 151, 70, [
      [92,553],[109,529],[131,514],[144,508],[153,514],[162,502],[174,502],
      [183,510],[199,508],[221,528],[240,551],[235,568],[215,548],[196,543],
      [181,552],[168,561],[150,551],[139,544],[114,550],[101,568]
    ]).refresh();
    const capsule = sprite('flight-capsule', 220, 695, 410, 125, [
      [222,737],[262,699],[591,699],[628,735],[622,790],[591,817],[263,817],[227,788]
    ]);
    const ctx = capsule.getContext();
    // The label belongs to the game. Keep the engraved ends and cover the sample word.
    const fill = ctx.createLinearGradient(0, 20, 0, 106);
    fill.addColorStop(0, '#16122b');
    fill.addColorStop(.5, '#0f0d20');
    fill.addColorStop(1, '#16122b');
    ctx.fillStyle = fill;
    ctx.fillRect(48, 23, 314, 78);
    capsule.refresh();
    capsule.add('shell', 0, 0, 0, 410, 125);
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
