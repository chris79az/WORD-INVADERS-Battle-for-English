import { readFileSync, writeFileSync } from 'node:fs';

const path = 'ios/Game/index.html';
let html = readFileSync(path, 'utf8');

function replaceOnce(anchor, replacement) {
  if (html.split(anchor).length !== 2) throw Error('Visual check anchor: ' + anchor);
  html = html.replace(anchor, replacement);
}

const start = "feedback('Flieg über die richtige Übersetzung.');";
replaceOnce(start, start + '\n      pickup=null;pickupDelay=Infinity;enemyDelay=Infinity;fireDelay=Infinity;');

replaceOnce('    function draw(){', `
    const visualCheckpoints=[
      [1,'01-Orbit'],[15,'02-Rechts-einflug',1],[20,'03-Rechts-vorbei',1],
      [34,'04-Freier-Orbit'],[51,'05-Links-einflug',-1],[56,'06-Links-vorbei',-1],
      [74,'07-Neuer-Umlauf']
    ];
    let visualStep=0, previousStationY, visualHold=false;
    // Die Marke bleibt stehen und das Spiel angehalten, bis XCTest sie antippt.
    function showVisualMarker(label){
      visualHold=true;
      const marker=document.createElement('button');
      marker.type='button';
      marker.setAttribute('aria-label',label);
      marker.style.cssText='position:fixed;left:0;top:50%;width:44px;height:44px;z-index:9999;background:transparent;border:0';
      marker.onclick=()=>{marker.remove();visualHold=false;};
      document.body.appendChild(marker);
    }
    function reportVisualCheck(){
      const step=visualCheckpoints[visualStep];
      if(visualHold||state!=='play'||!step||clock<step[0])return;
      const [,label,side]=step;
      const stations=view.scenery.filter(item=>item.extent>=90);
      const station=stations.find(item=>item.x===(side===1?W:0));
      const visibleStations=stations.filter(item=>item.object.visible);
      const moving=visualStep===2||visualStep===5;
      let error='';
      if(view.hull.texture.key!=='flight-scout'||Math.abs(view.hull.displayWidth-46)>.01||
          Math.abs(view.hull.displayHeight-28)>.01)error='Scout-Rumpf muss die Maße 46 × 28 haben';
      else if(view.orbit.texture.key!=='orbit'||!view.orbit.visible||view.debris||view.secondField)
        error='Orbit muss ohne Vollbildwechsel sichtbar bleiben';
      else if(side?(visibleStations.length!==1||visibleStations[0]!==station):visibleStations.length!==0)
        error='Wrack im falschen Flugabschnitt: '+label;
      else if(moving&&station.object.y-previousStationY<200)
        error='Wrack bewegt sich nicht durch das Spielfeld: '+label;
      if(error){
        showVisualMarker('Sichtprüfung fehlgeschlagen: '+error);
        visualStep=visualCheckpoints.length;
        return;
      }
      if(side)previousStationY=station.object.y;
      showVisualMarker(label);
      visualStep++;
    }
    function draw(){`);

replaceOnce("if(state==='play')update(dt);", "if(state==='play'&&!visualHold)update(dt);");

const frame = '          draw();';
replaceOnce(frame, frame + '\n          reportVisualCheck();');
writeFileSync(path, html);
