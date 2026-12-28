// Original capital ship encounter: iPhone-only simulation and layered Phaser VFX.
(() => {
  const RULES = Object.freeze({ firstAt: 60, repeatAfter: 90, shield: 12, hull: 24, points: 300, entrance: 1.65, destruction: 2.45 });
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const imageNames = ['shield','shield-cracked','impact','fire','smoke','explosion'];
  const images = Object.fromEntries(imageNames.map(n => ['boss-' + n, 'assets/cockpit/boss-effects/' + n + '.webp']));
  const burns = [[-.25,-.17],[.24,.13],[-.17,.23],[.08,-.28],[.28,-.04]];
  const blasts = [[0,-.17,.02,82],[.24,.14,.25,100],[-.26,.08,.47,90],[0,.04,.68,185],[.15,-.26,.96,100],[-.25,.25,1.22,108],[.23,.25,1.48,86]];
  function create(width, height) {
    return { phase:'shield', age:0, x:width/2, y:-110, size:Math.min(width*.55,height*.43,198),
      shield:RULES.shield,hull:RULES.hull,hits:[],attack:1.55,aim:null,shieldBreak:0,destroyAge:0 };
  }
  function advance(b, dt, width, height, ship, hazards) {
    b.age += dt;
    b.hits.forEach(h => h.age+=dt);
    b.hits=b.hits.filter(h=>h.age<.42);
    b.shieldBreak=Math.max(0,b.shieldBreak-dt);
    if(b.phase==='destroying'){
      b.destroyAge+=dt;
      return b.destroyAge>=RULES.destruction;
    }
    b.size=Math.min(width*.55,height*.43,198);
    const entry=clamp(b.age/RULES.entrance,0,1);
    const ease=entry*entry*(3-2*entry);
    const target=Math.min(height*.43,Math.max(58+b.size*.46,height*.30));
    b.x=width/2+Math.sin(Math.max(0,b.age-RULES.entrance)*.75)*width*.115*ease;
    b.y=-b.size+(target+b.size)*ease+Math.sin(b.age*1.6)*5*ease;
    if(b.age<RULES.entrance||b.phase==='quiz')return false;
    b.attack-=dt;
    if(!b.aim&&b.attack<=.48){
      b.aim={x:ship.x,y:ship.y};
    }
    if(b.attack<=0){
      const target=b.aim||ship;
      // Telegraphed fan of projectiles, not unavoidable homing shots.
      for(const [offset,spread] of [[-.23,-.25],[0,0],[.23,.25]]){
        const x=b.x+offset*b.size,y=b.y+b.size*.20;
        const a=Math.atan2(target.y-y,target.x-x)+spread;
        const speed=b.phase==='hull'?185:158;
        hazards.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,boss:true});
      }
      b.aim=null;
      b.attack=b.phase==='hull'?1.48:2.05;
    }
    return false;
  }
  function radius(b) {
    return b.size*(b.phase==='shield'?.53:.43);
  }
  function shotHits(b,shot,oldY) {
    if(!b||b.age<.9||!['shield','hull'].includes(b.phase))return false;
    const rx=radius(b),ry=rx*.88,dx=shot.x-b.x;
    if(Math.abs(dx)>=rx)return false;
    const half=ry*Math.sqrt(1-(dx/rx)**2);
    return oldY>=b.y-half&&shot.y<=b.y+half;
  }
  function hit(b,shot) {
    const shield=b.phase==='shield';
    b.hits.push({x:shot.x-b.x,y:clamp(shot.y-b.y,-b.size*.48,b.size*.48),age:0,shield});
    if(b.hits.length>12)b.hits.shift();
    if(shield){
      b.shield=Math.max(0,b.shield-1);
      if(!b.shield){b.phase='quiz';b.aim=null;return 'quiz';}
    }else{
      b.hull=Math.max(0,b.hull-1);
      if(!b.hull){b.phase='destroying';b.destroyAge=0;b.aim=null;return 'destroying';}
    }
    return null;
  }
  function collides(b,ship) {
    if(!b||b.age<RULES.entrance||!['shield','hull'].includes(b.phase))return false;
    const r=radius(b)+12;
    return ((ship.x-b.x)/r)**2+((ship.y-b.y)/(r*.88))**2<1;
  }
  function createView(scene) {
    const sprite=(key,depth)=>scene.add.image(0,0,key).setDepth(depth).setVisible(false);
    const pool=(key,count,depth)=>Array.from({length:count},()=>sprite(key,depth));
    const text=(size,color)=>scene.add.text(0,0,'',{fontFamily:'system-ui',fontSize:size+'px',fontStyle:'700',color}).setOrigin(.5).setDepth(4.5).setVisible(false);
    return {
      hull:sprite('flight-capital',.8),
      shield:sprite('boss-shield',1.25), cracked:sprite('boss-shield-cracked',1.3),
      fire:pool('boss-fire',5,1.4), smoke:pool('boss-smoke',5,1.5),
      impact:pool('boss-impact',12,3.8), blast:pool('boss-explosion',7,3.9),
      debris:pool('flight-wreckage',10,3.7),
      glow:scene.add.graphics().setDepth(2.5), bars:scene.add.graphics().setDepth(4.4),
      title:text(12,'#ffc45c'),shieldText:text(11,'#a5efff'),hullText:text(11,'#ffd3a0')
    };
  }
  function draw(v,b,width) {
    const sprites=[v.hull,v.shield,v.cracked,...v.fire,...v.smoke,...v.impact,...v.blast,...v.debris,v.title,v.shieldText,v.hullText];
    sprites.forEach(s=>s.setVisible(false));
    v.glow.clear();v.bars.clear();
    if(!b)return;
    const {x,y,size,age}=b;
    const show=(s,px,py,diameter,alpha=1,rotation=0)=>s.setVisible(true).setPosition(px,py).setDisplaySize(diameter,diameter).setAlpha(alpha).setRotation(rotation);
    const dying=b.phase==='destroying',d=b.destroyAge;
    const hullAlpha=dying?clamp(1-(d-.48)/1.08,0,1):1;
    if(hullAlpha>0)show(v.hull,x,y,size,hullAlpha,dying?Math.sin(d*18)*.025:0);
    const shieldPhase=b.phase==='shield'||b.phase==='quiz';
    if(shieldPhase||b.shieldBreak>0){
      const ratio=b.shield/RULES.shield;
      const breaking=b.phase==='hull';
      const opacity=breaking?b.shieldBreak/.65:b.phase==='quiz'?.24:.58+.16*Math.sin(age*5);
      const shieldSize=size*(breaking?1.24+.25*(1-opacity):1.24+.025*Math.sin(age*3));
      show(v.shield,x,y,shieldSize,opacity);
      if(ratio<.7)show(v.cracked,x,y,shieldSize,opacity*(1-ratio)*.93);
    }
    if(b.aim&&!dying){
      const a=clamp((.48-b.attack)/.48,0,1);
      for(const side of [-1,1]){
        const px=x+side*size*.23,py=y+size*.2;
        v.glow.fillStyle(0xff9a62,.12+.17*a).fillCircle(px,py,7+7*a);
        v.glow.fillStyle(0xffe6ae,.48+.4*a).fillCircle(px,py,2+3*a);
      }
    }
    const damage=1-b.hull/RULES.hull;
    if(damage>0){
      const count=Math.min(burns.length,Math.ceil(damage*burns.length));
      burns.slice(0,count).forEach(([dx,dy],i)=>{
        const t=age*3.1+i*1.73,fade=dying?clamp(1-d/2.1,0,1):1;
        const px=x+dx*size,py=y+dy*size;
        show(v.fire[i],px,py-3, size*(.22+.11*damage)*(.88+.12*Math.sin(t*5)),(.72+.18*Math.sin(t*3))*fade,Math.sin(t)*.12);
        show(v.smoke[i],px+Math.sin(t)*6,py-size*.13-(4+6*Math.sin(t*.6)),size*(.32+.19*damage),(.36+.24*damage)*fade,t*.09);
      });
    }
    b.hits.forEach((h,i)=>{
      const p=h.age/.42,px=x+h.x,py=y+h.y;
      show(v.impact[i],px,py,14+p*33,(1-p)*.95,i*.63);
      if(h.shield)v.glow.lineStyle(2,0x6ffaff,(1-p)*.75).strokeCircle(px,py,4+p*20);
    });
    if(dying){
      blasts.forEach(([dx,dy,start,diameter],i)=>{
        const t=(d-start)/.94;
        if(t>=0&&t<1)show(v.blast[i],x+dx*size,y+dy*size,diameter*(.28+1.05*t)*size/198,Math.min(1,t*8+.28)*(1-t),i*.8);
      });
      if(d>.55){
        const t=d-.55;
        v.debris.forEach((part,i)=>{
          const a=i*Math.PI*2/v.debris.length+.12;
          const speed=34+(i%4)*22;
          show(part,x+Math.cos(a)*speed*t,y+Math.sin(a)*speed*t,13+(i%3)*7,clamp(1-t/1.9,0,1),a+t*(i%2?-1:1)*2.8);
        });
        if(d<1.38)v.glow.lineStyle(3,0xffd69a,clamp(1-(d-.55)/.83,0,.7)).strokeCircle(x,y,20+(d-.55)*135);
      }
    }
    // Attached status at the top of the free windshield; no extra layout.
    v.title.setPosition(width/2,9).setText(dying?'GROSSKAMPFSCHIFF · ZERSTÖRT':'GROSSKAMPFSCHIFF').setVisible(true);
    const barWidth=width*.36, gap=width*.035, left=width/2-gap/2-barWidth;
    const fractions=[b.shield/RULES.shield,b.hull/RULES.hull],colors=[0x35d7ef,0xff9a46];
    for(let i=0;i<2;i++){
      const bx=left+i*(barWidth+gap);
      v.bars.fillStyle(0x07121d,.94).fillRect(bx,19,barWidth,17);
      v.bars.fillStyle(colors[i],.82).fillRect(bx+2,21,(barWidth-4)*fractions[i],13);
      v.bars.lineStyle(1,colors[i],.9).strokeRect(bx,19,barWidth,17);
      const label=i?v.hullText:v.shieldText;
      label.setPosition(bx+barWidth/2,27.5).setText((i?'RUMPF ':'SCHILD ')+Math.round(fractions[i]*100)+' %').setVisible(true);
    }
  }
  window.iphoneBoss={RULES,images,create,advance,shotHits,hit,collides,radius,createView,draw};
})();
