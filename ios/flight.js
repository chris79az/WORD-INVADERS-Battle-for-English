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
    // Living capital ship is reserved for the boss. Scenery uses separate cold wrecks.
    'wreck-cruiser': 'assets/cockpit/wrecks/cruiser.webp',
    'wreck-ring': 'assets/cockpit/wrecks/ring.webp',
    'wreck-freighter': 'assets/cockpit/wrecks/freighter.webp',
    'wreck-fragments': 'assets/cockpit/wrecks/fragments.webp',
    'enemy-fireball': 'assets/cockpit/enemy-effects/fireball.webp',
    'enemy-shrapnel': 'assets/cockpit/enemy-effects/shrapnel.webp',
    'enemy-plasma': 'assets/cockpit/enemy-effects/plasma.webp',
    'enemy-secondary': 'assets/cockpit/enemy-effects/secondary.webp',
    'enemy-ring': 'assets/cockpit/enemy-effects/ring.webp',
    'enemy-smoke': 'assets/cockpit/enemy-effects/smoke.webp',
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

  // Cold, visibly broken silhouettes only. Not targets: no collision bodies,
  // threat marks, weapon glow, engine flames, HUD, or movement towards the player.
  createScenery(scene, width) {
    const entries = [
      ['cruiser', 'wreck-cruiser', 2, .15, .55, 39, .76, -2, -.09],
      ['ring', 'wreck-ring', 25, .86, .59, 31, .70, -2, .08],
      ['freighter', 'wreck-freighter', 59, .16, .52, 36, .76, -2, -.14],
      ['wreckage-a', 'wreck-fragments', 16, .88, .22, 75, .73, -1.7, .27],
      ['wreckage-b', 'wreck-fragments', 45, .11, .19, 83, .67, -1.7, -.34],
      ['wreckage-c', 'wreck-fragments', 83, .88, .31, 66, .72, -1.7, -.22],
      ['wreckage-d', 'wreck-fragments', 95, .09, .18, 87, .68, -1.7, .36]
    ];
    return entries.map(([id, key, arrival, lane, size, speed, opacity, depth, spin]) => {
      const object = scene.add.image(0, 0, key).setDepth(depth).setAlpha(opacity);
      const w = width * size, h = w * object.height / object.width;
      const extent = Math.hypot(w,h)/2+4; // rotation cannot reveal an early respawn
      object.setDisplaySize(w, h).setVisible(false);
      return { id, object, x: width * lane, arrival, speed, extent, spin };
    });
  },

  moveScenery(objects, clock, top, height, width) {
    for (const { object, x, arrival, speed, extent, spin } of objects) {
      // Even at an unusually tall aspect ratio, fully leave the screen before recycling.
      const period = Math.max(this.sceneryPeriod,(height+2*extent)/speed+2);
      const cycle = Math.floor((clock - arrival) / period);
      const age = clock - arrival - cycle * period;
      const y = age * speed - extent;
      const mirrored = Math.abs(cycle) % 2 === 1;
      const sign = mirrored ? -1 : 1;
      object.setFlipX(mirrored)
        .setRotation(sign*(spin*age*.19 + .18*Math.sin(age*.22)))
        .setVisible(y < height + extent)
        .setPosition(mirrored ? width - x : x, y - top);
    }
  },

  // The boss' high-quality impact/explosion/smoke textures also appear on
  // normal enemies, combined with new burst textures. VFX only: no hitboxes.
  explosionLimit: 12,

  makeExplosion(x,y,size) {
    const random = () => Math.random();
    const choose = list => list[Math.floor(random()*list.length)];
    const main = choose(['boss-explosion','enemy-fireball','enemy-shrapnel','enemy-plasma','enemy-secondary']);
    const second = choose(['enemy-fireball','enemy-shrapnel','enemy-secondary','boss-explosion'].filter(k=>k!==main));
    const time = .65+random()*.38;
    return {
      x,y,size:Math.max(28,size)*(.92+random()*.22),time,duration:time,main,second,
      smoke:choose(['enemy-smoke','boss-smoke']),angle:random()*Math.PI*2,
      side:random()<.5?-1:1,delay:.13+random()*.14,ring:random()<.74,
      sparks:Array.from({length:6+Math.floor(random()*5)},()=>({
        a:random()*Math.PI*2,speed:30+random()*84,life:.34+random()*.38,
        heat:random()<.35,weight:.7+random()*1.25
      }))
    };
  },

  createExplosionView(scene) {
    const sprite=(key,depth)=>scene.add.image(0,0,key).setDepth(depth).setVisible(false);
    return {
      sparks:scene.add.graphics().setDepth(2.55),
      pool:Array.from({length:this.explosionLimit},()=>({
        smoke:sprite('boss-smoke',1.45), ring:sprite('enemy-ring',1.55),
        main:sprite('boss-explosion',2.12), second:sprite('enemy-secondary',2.13),
        flash:sprite('boss-impact',2.14)
      }))
    };
  },

  drawExplosions(view,explosions) {
    const g=view.sparks;
    g.clear();
    const clamp=n=>Math.max(0,Math.min(1,n));
    const show=(sprite,key,x,y,size,alpha,rotation)=>{
      if(alpha<=0)return;
      if(sprite.texture.key!==key)sprite.setTexture(key);
      sprite.setPosition(x,y).setDisplaySize(size,size).setAlpha(clamp(alpha))
        .setRotation(rotation).setVisible(true);
    };
    view.pool.forEach((v,i)=>{
      Object.values(v).forEach(s=>s.setVisible(false));
      const e=explosions[i];
      if(!e)return;
      const {x,y,size,angle,side}=e;
      const age=e.duration-e.time, p=clamp(age/e.duration);
      // Fast white impact, then two volumes of hot expanding gas, a thin
      // optional shock front, slower smoke and independently moving fragments.
      const hot=1-Math.pow(p,.84);
      show(v.main,e.main,x,y,size*(.58+1.24*p),Math.min(1,.48+age*18)*hot,angle+side*p*.4);
      const sub=clamp((age-e.delay)/(e.duration-e.delay));
      if(age>=e.delay)show(v.second,e.second,x+side*size*.18,y-size*.10,
        size*(.36+.84*sub),Math.min(1,sub*9+.15)*(1-sub)*.84,-angle+sub*.7);
      if(age<.15)show(v.flash,'boss-impact',x,y,size*(.55+age*2.7),1-age/.15,angle);
      if(e.ring&&p<.65)show(v.ring,'enemy-ring',x,y,size*(.52+p*2.1),(1-p/.65)*.64,angle*.5);
      if(p>.12)show(v.smoke,e.smoke,x+side*p*size*.22,y-p*size*.28,
        size*(.62+1.15*p),Math.min(1,(p-.12)*5)*(1-p)*.70,angle*.5+side*p);
      for(const s of e.sparks){
        if(age>=s.life)continue;
        const t=age/s.life,alpha=(1-t)*.85;
        const dx=Math.cos(s.a),dy=Math.sin(s.a),r=s.speed*age*(1-.28*t);
        const px=x+dx*r,py=y+dy*r,tail=3+6*(1-t)*s.weight;
        g.lineStyle(s.weight,s.heat?0xffba57:0xffe6bf,alpha)
          .beginPath().moveTo(px-dx*tail,py-dy*tail).lineTo(px,py).strokePath();
        g.fillStyle(s.heat?0xff9b35:0x929da5,alpha)
          .fillRect(px-s.weight/2,py-s.weight/2,s.weight,s.weight);
      }
    });
  },

  // Match the lower diagonal struts in cockpit.css. Keep the whole player
  // sprite inside the visible windshield even in the bottom corners.
  sideInset(y, halfHeight, width, height) {
    const supportHeight = width * .145;
    const depth = Math.max(0, Math.min(1, (y + halfHeight - (height - supportHeight)) / supportHeight));
    return width * .155 * depth;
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
