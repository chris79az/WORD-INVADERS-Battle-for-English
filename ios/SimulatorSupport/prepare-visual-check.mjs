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
    let visualStep=0, previousStationY;
    function reportVisualCheck(){
      const step=visualCheckpoints[visualStep];
      if(state!=='play'||!step||clock<step[0])return;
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
        el('word').setAttribute('aria-label','Sichtprüfung fehlgeschlagen: '+error);
        visualStep=visualCheckpoints.length;
        return;
      }
      if(side)previousStationY=station.object.y;
      el('word').setAttribute('aria-label',label);
      visualStep++;
    }
    function draw(){`);

const frame = '          draw();';
replaceOnce(frame, frame + '\n          reportVisualCheck();');
writeFileSync(path, html);
