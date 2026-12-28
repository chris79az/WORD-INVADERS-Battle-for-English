import { readFileSync, writeFileSync } from 'node:fs';

const path = 'ios/Game/index.html';
let html = readFileSync(path, 'utf8');
function replaceOnce(anchor, replacement) {
  if (html.split(anchor).length !== 2) throw Error('Visual check anchor: ' + anchor);
  html = html.replace(anchor, replacement);
}

// Simulator-only: render reproducible sample times from the actual renderer,
// while the real start, correction and pause buttons still work.
const start = "feedback('Flieg über die richtige Übersetzung.');";
replaceOnce(start, start + '\n      prepareVisualFlight();');
replaceOnce("window.addEventListener('blur',pause);",
  "window.addEventListener('blur',()=>{if(!visualActive)pause()});");
replaceOnce("window.addEventListener('pagehide',pause);",
  "window.addEventListener('pagehide',()=>{if(!visualActive)pause()});");
replaceOnce("document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});",
  "document.addEventListener('visibilitychange',()=>{if(document.hidden&&!visualActive)pause()});");

replaceOnce('    function draw(){', `
    const skyStepTime=W*flight.skyTileRatio/flight.skySpeed;
    const skyPeriod=flight.skyStripLength(W)/flight.skySpeed;
    const visualCheckpoints=[
      ...Array.from({length:12},(_,i)=>[i*skyStepTime+1,'Strecke-'+String(i+1).padStart(2,'0'),null]),
      [11,'Grosskampfschiff','capital'],[36,'Orbitalstation','station'],
      [68,'Forschungskreuzer','explorer'],[89,'Truemmer','wreckage-c'],
      [119,'Parallax-Seitenwechsel','capital'],
      [skyPeriod-.1,'Umlauf-vorher',null],[skyPeriod+.1,'Umlauf-nachher',null]
    ];
    let visualStep=0,visualActive=false,visualMarker=null,visualContinuity=null;
    function prepareVisualFlight(){
      visualActive=true;visualStep=0;visualContinuity=null;clock=visualCheckpoints[0][0];
      // The offline guest fixture keeps the foreground as in a real flight.
      current=exampleWords[0];el('word').textContent=current[0];
      candidates=['wall'];enemies=[];spawnWord();
      if(!pickup)throw Error('Snapshot capsule missing');
      pickup.x=pickup.base=W/2;pickup.y=H*.34;
      spawnEnemy(ENEMY_LANES[0],'standard',false);
      spawnEnemy(ENEMY_LANES[4],'standard',false);
      enemies[0].y=H*.14;enemies[1].y=H*.20;
      shots=[{x:ship.x,y:H*.58,powered:false},{x:ship.x,y:H*.68,powered:false}];
      enemyDelay=fireDelay=pickupDelay=Infinity;
    }
    function skyCoversScreen(){
      const ranges=view.sky.filter(i=>i.visible).map(i=>[i.y-i.displayHeight/2,i.y+i.displayHeight/2]).sort((a,b)=>a[0]-b[0]);
      const top=-screenTop,bottom=screenHeight-screenTop;
      return ranges.length>0&&ranges[0][0]<=top+.1&&ranges.at(-1)[1]>=bottom-.1&&
        ranges.every((r,i)=>i===0||r[0]<=ranges[i-1][1]+.1);
    }
    function checkSkyContinuity(){
      if(visualContinuity!==null)return visualContinuity;
      let valid=flight.skyTileCount===12&&Math.abs(flight.skyStripLength(W)/W-50/3)<1e-8;
      const seen=new Set();
      // Check every join (including the wrap), every segment midpoint and
      // hundreds of intervening scroll positions in the actual Phaser scene.
      for(let i=0;i<=12;i++){
        for(const offset of [-.01,0,.01,skyStepTime/2]){
          flight.moveSky(view.sky,i*skyStepTime+offset,screenTop,screenHeight,W);
          valid=valid&&skyCoversScreen();
          for(const image of view.sky.filter(i=>i.visible)){
            seen.add(image.texture.key);
            const source=image.texture.getSourceImage();
            valid=valid&&source.width===540&&source.height===750&&!image.flipY;
          }
        }
      }
      for(let time=0;time<=skyPeriod;time+=.75){
        flight.moveSky(view.sky,time,screenTop,screenHeight,W);
        valid=valid&&skyCoversScreen();
      }
      valid=valid&&seen.size===12&&Array.from({length:12},(_,i)=>flight.skyKey(i)).every(k=>seen.has(k));
      flight.moveSky(view.sky,clock,screenTop,screenHeight,W);
      visualContinuity=valid;
      return valid;
    }
    function prepareDragPickup(label,x){
      // A real next capsule cannot spawn until the prior bonus animation
      // has finished. The frozen simulator fixture skips that delay, so
      // clear old transient effects before showing the next capsule.
      if(correct>0){
        coreFlight=null;dockEffect=null;shockwave=null;explosions=[];particles=[];shots=[];
      }
      enemies=[];hazards=[];candidates=[label];spawnWord();
      if(!pickup)throw Error('Drag fixture capsule missing');
      pickup.x=pickup.base=x;pickup.y=ship.y-DOCK_Y;
      el('word').setAttribute('aria-label','Testkapsel bereit: '+label);
    }
    function reportVisualCheck(){
      if(!visualActive||visualMarker||state!=='play'||visualStep>=visualCheckpoints.length)return;
      const [time,label,id]=visualCheckpoints[visualStep];
      const prop=id&&view.scenery.find(p=>p.id===id);
      let error='';
      if(view.hull.texture.key!=='flight-scout'||Math.abs(view.hull.displayWidth-46)>.01||
          Math.abs(view.hull.displayHeight-28)>.01)error='Scout-Rumpf muss die Maße 46 × 28 haben';
      else if(view.debris||view.secondField||!view.sky||!skyCoversScreen()||!checkSkyContinuity())
        error='Sternenhimmel deckt den Bildschirm nicht lückenlos ab';
      else if(prop){
        const y=prop.object.y;
        const x=prop.object.x;
        const visible=prop.object.visible;
        flight.moveScenery(view.scenery,time+1,screenTop,screenHeight,W);
        const delta=prop.object.y-y;
        flight.moveScenery(view.scenery,time,screenTop,screenHeight,W);
        if(!visible||Math.abs(delta-prop.speed)>.1)error='Parallax-Bewegung fehlt: '+label;
        else if(label==='Parallax-Seitenwechsel'&&Math.abs(x-(W-prop.x))>.1)error='Nächster Umlauf fehlt';
      }
      const marker=document.createElement('button');
      marker.type='button';
      marker.setAttribute('aria-label',error?'Sichtprüfung fehlgeschlagen: '+error:label);
      marker.style.cssText='position:fixed;left:0;top:50%;width:44px;height:44px;z-index:9999;background:transparent;border:0';
      marker.onclick=()=>{
        marker.remove();visualMarker=null;
        if(error){visualStep=visualCheckpoints.length;return;}
        visualStep++;
        if(visualStep<visualCheckpoints.length){clock=visualCheckpoints[visualStep][0];return;}
        // Switch to the actual touch/docking pathway (same drag as the prior
        // passing functional test). Only the spawn positions are deterministic.
        current=exampleWords[0];queue=[exampleWords[1]];
        el('word').textContent=current[0];
        placeShip(W/2,H*.8);
        prepareDragPickup('window',260);
      };
      visualMarker=marker;document.body.appendChild(marker);
    }
    function draw(){`);
replaceOnce("if(state==='play')update(dt);", "if(state==='play'&&!visualActive)update(dt);");
replaceOnce('          draw();', '          draw();\n          reportVisualCheck();');
replaceOnce("      hud();\n    }\n    function checkWord", "      hud();\n      if(visualActive&&visualStep===visualCheckpoints.length&&correct===1&&wrong===0)prepareDragPickup('room',100);\n    }\n    function checkWord");
replaceOnce("el('xp').textContent=xp;", "el('xp').textContent=xp;el('xp').setAttribute('aria-label','Lern-XP: '+xp);el('score').setAttribute('aria-label','Punkte: '+score);");
writeFileSync(path, html);
