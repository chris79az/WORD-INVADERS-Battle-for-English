import { readFileSync, writeFileSync } from 'node:fs';

// Applied after packaging only by the functional simulator job.
const path = 'ios/Game/index.html';
let html = readFileSync(path, 'utf8');

function replaceOnce(anchor, replacement) {
  if (html.split(anchor).length !== 2) {
    throw new Error('Functional fixture anchor missing or ambiguous: ' + anchor);
  }
  html = html.replace(anchor, replacement);
}

replaceOnce(
  "function spawnWord(){",
  "function spawnWord(){\n      if(answered>=2)return;"
);
replaceOnce(
  "const y=Math.min(75,H*.22);",
  "const y=ship.y-DOCK_Y;"
);
replaceOnce(
  "queue=shuffle(words);resetInput();nextQuestion();spawnWord();hud();",
  "queue=[exampleWords[0],exampleWords[1]];resetInput();nextQuestion();spawnWord();hud();"
);
replaceOnce(
  "const label=candidates[0];",
  "const label=answered===0?current[1]:current[2];"
);
replaceOnce(
  "const base=lanes[Math.floor(random(lanes.length))];",
  "const base=answered===0?260:100;el('word').setAttribute('aria-label','Testkapsel bereit: '+label);"
);
replaceOnce(
  "pickup.y+=WORD_SPEED*dt;",
  "pickup.x=pickup.base;"
);
replaceOnce(
  "if(enemyDelay<=0&&enemies.length<enemyLimit){",
  "if(false&&enemyDelay<=0&&enemies.length<enemyLimit){"
);
replaceOnce(
  "el('xp').textContent=xp;",
  "el('xp').textContent=xp;el('xp').setAttribute('aria-label','Lern-XP: '+xp);el('score').setAttribute('aria-label','Punkte: '+score);"
);

writeFileSync(path, html);
