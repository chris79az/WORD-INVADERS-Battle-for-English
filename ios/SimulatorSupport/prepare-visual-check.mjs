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
    const visualCheckpoints=[
      [1,'01-Orbit',null],[11,'02-Grosskampfschiff','capital'],
      [36,'03-Orbitalstation','station'],[68,'04-Forschungskreuzer','explorer'],
      [89,'05-Truemmer','wreckage-c'],[119,'06-Neuer-Umlauf','capital']
    ];
    let visualStep=0,visualActive=false,visualMarker=null;
    function prepareVisualFlight(){
      visualActive=true;visualStep=0;clock=visualCheckpoints[0][0];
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
      const ranges=view.sky.map(i=>[i.y-i.displayHeight/2,i.y+i.displayHeight/2]).sort((a,b)=>a[0]-b[0]);
      const top=-screenTop,bottom=screenHeight-screenTop;
      return ranges[0][0]<=top+.1&&ranges.at(-1)[1]>=bottom-.1&&
        ranges.every((r,i)=>i===0||r[0]<=ranges[i-1][1]+.1);
    }
    function checkSkyContinuity(){
      const edge=flight.skyTileHeight(W,screenHeight)/7;
      for(const sample of [edge-.01,edge+.01,flight.sceneryPeriod-.01,flight.sceneryPeriod+.01]){
        flight.moveSky(view.sky,sample,screenTop,screenHeight,W);
        if(!skyCoversScreen())return false;
      }
      flight.moveSky(view.sky,clock,screenTop,screenHeight,W);
      return true;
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
        else if(visualStep===5&&Math.abs(x-(W-prop.x))>.1)error='Nächster Umlauf fehlt';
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
        // Actual game code produces the correction from the deliberately wrong pickup.
        pickup.x=ship.x;pickup.y=ship.y-DOCK_Y;
        checkWord(ship.x,ship.y);
      };
      visualMarker=marker;document.body.appendChild(marker);
    }
    function draw(){`);
replaceOnce("if(state==='play')update(dt);", "if(state==='play'&&!visualActive)update(dt);");
replaceOnce('          draw();', '          draw();\n          reportVisualCheck();');
writeFileSync(path, html);
