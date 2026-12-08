// CCT360: variables, arrays, conditionals, DOM, timers and Canvas 2D.
const canvas = document.getElementById('art');
const ctx = canvas.getContext('2d');
const choices = document.getElementById('choices');
const advance = document.getElementById('advance');
const feedback = document.getElementById('feedback');
let stage = 0;
let seen = [];
let packed = [];
let recalled = [];
let newMemories = [];
let timer;
let remaining = 0;
let warmth = 0;
let frame = 0;
let ending = 1;
let finalKind = -1;
let finalMemory = -1;
const choiceButtons = [];
const choiceNumbers = [];
const choiceKinds = [];
const choiceLabels = [];
const objects = ['Family photo','Chai','Chilling with friends','Home-cooked meal','Favourite book','Video games','Evening drive','Favourite hoodie','Music from home'];
// Physical keepsakes share the same index as their associated memories.
const keepsakes = ['Family photograph','Favourite chai mug','Photo with friends','Handwritten recipe book','Favourite book','Gaming controller','Car keychain','Favourite hoodie','Headphones'];
const meanings = ['A family photo on your desk makes the room feel less empty.','Evening chai at home, when one conversation turned into another.','Sitting with friends for hours, joking about everything and nothing, without checking the time.','Coming home to a plate of biryani or daal and rice, without having to think about dinner.','A familiar story to return to after a long day of lectures.','Late-night gaming with friends, laughing through the headset.','Driving through Karachi with the windows down and a familiar playlist on.','The hoodie you always reached for, now keeping you warm on the walk to class.','A familiar song makes the distance feel a little smaller.'];
const fresh = ['First snowfall','Campus friends','University routine','A favourite café','Cooking for myself','A call back home','Gaming with friends back home','Campus gym'];
const freshText = ['The first snow becomes a memory, not just a surprise.','A stranger becomes someone you look forward to seeing.','The walk to class begins to feel familiar.','Someone remembers your usual order.','A recipe becomes a new ritual in a new kitchen.','Two time zones, one familiar voice.','A gaming session with friends back home becomes a way to stay close, even from far away.','A familiar routine after a long day of classes.'];
const chapter = ['KARACHI, PAKISTAN','DEPARTURE','IN TRANSIT','CANADA','MAKING A LIFE','BELONGING'];
const titles = ['Somewhere Between<br>Home and Here','What do you take<br>with you?','Somewhere above<br>the clouds','A different<br>kind of quiet','Little things<br>become familiar','Two places.<br>One sense of home.'];
const prompts = ['Before everything changed.','Only three things fit.','Distance takes time.','Open what you carried.','Make room for new memories.','Look at what you carry now.'];
const instructions = ['Think of an ordinary day in Karachi. Open any two memories and notice what made home feel like home. Select again to close a memory.','You cannot pack your entire life into a suitcase. Choose three belongings that remind you of the people, places and moments you are leaving behind. Select a packed item again, or tap it inside the suitcase, to remove it.','Watch the clouds pass outside the window. Your arrival button will appear after eight seconds.','Open each of the three belongings you packed in Karachi. Notice how the room becomes warmer as familiar moments return. Select again to close a memory.','Choose three small moments that make student life in Canada feel more like your own. Calls home and gaming with friends back home keep old connections close; other choices build new routines. Your mix shapes the final atlas. Select again to remove a memory.','The things you missed and the moments you found now share one space. Tap a memory in the illustration or select it below to revisit it. Begin again to explore different choices.'];
const quotes = ['You never realize how familiar a place feels until you leave it.','You can pack your belongings, but it is the memories that travel with you.','The distance between two places is not just measured in kilometres.','Missing home and making a new one can happen at the same time.','Slowly, the unfamiliar began to feel familiar.','Home is something you carry, and something you create.'];
function has(list,n) {
  for(let i=0;i<list.length;i++) {
    if(list[i]===n)return true;
  }
  return false;
}
function toggle(list,n,limit) {
  for(let i=0;i<list.length;i++) {
    if(list[i]===n) {
      list.splice(i,1);
      return;
    }
  }
  if(list.length<limit)list.push(n);
}
// Build buttons once per chapter. Updating their styles in place preserves keyboard focus.
function button(text, n, kind) {
  let b = document.createElement('button');
  b.className = 'choice';
  b.innerHTML = text;
  b.addEventListener('click', function() {
    choose(n, kind);
  });
  choices.appendChild(b);
  choiceButtons.push(b);
  choiceNumbers.push(n);
  choiceKinds.push(kind);
  choiceLabels.push(text);
}
function buildChoices() {
  choices.innerHTML = '';
  choiceButtons.splice(0, choiceButtons.length);
  choiceNumbers.splice(0, choiceNumbers.length);
  choiceKinds.splice(0, choiceKinds.length);
  choiceLabels.splice(0, choiceLabels.length);
  if (stage === 0) {
    for (let i = 0; i < objects.length; i++) button(objects[i], i, 0);
  }
  else if (stage === 1) {
    for (let i = 0; i < keepsakes.length; i++) button(keepsakes[i] + (has(seen,i) ? ' · remembered earlier' : ''), i, 0);
  }
  else if (stage === 3) {
    for (let i = 0; i < packed.length; i++) button(keepsakes[packed[i]], packed[i], 0);
  }
  else if (stage === 4) {
    for (let i = 0; i < fresh.length; i++) button(fresh[i], i, 1);
  }
  else if (stage === 5) {
    for (let i = 0; i < packed.length; i++) button('Karachi · ' + keepsakes[packed[i]], packed[i], 0);
    for (let i = 0; i < newMemories.length; i++) button('Canada · ' + fresh[newMemories[i]], newMemories[i], 1);
  }
  renderChoices();
}
function renderChoices() {
  for (let i = 0; i < choiceButtons.length; i++) {
    let n = choiceNumbers[i];
    let selected = false;
    if (stage === 0) selected = has(seen, n);
    else if (stage === 1) selected = has(packed, n);
    else if (stage === 3) selected = has(recalled, n);
    else if (stage === 4) selected = has(newMemories, n);
    else if (stage === 5) selected = finalMemory === n && finalKind === choiceKinds[i];
    choiceButtons[i].className = selected ? 'choice selected' : 'choice';
    choiceButtons[i].setAttribute('aria-pressed', selected ? 'true' : 'false');
    choiceButtons[i].innerHTML = choiceLabels[i] + (selected ? ' ✓ (selected)' : '');
  }
  advance.style.display = 'none';
  if ((stage === 0 && seen.length >= 2) || (stage === 1 && packed.length === 3) || (stage === 2 && remaining === 0) || (stage === 3 && recalled.length === 3) || (stage === 4 && newMemories.length === 3) || stage === 5) advance.style.display = 'block';
}
function choose(n, kind) {
  if (stage === 0) {
    toggle(seen,n,objects.length);
    feedback.innerHTML = has(seen,n) ? meanings[n] : 'Memory closed. Keep at least two memories open to continue.';
  }
  else if (stage === 1) {
    if (!has(packed,n) && packed.length === 3) {
      feedback.innerHTML = '3 / 3 packed. Your suitcase is full. Remove one belonging to make room for another.';
    }
    else {
      toggle(packed,n,3);
      feedback.innerHTML = packed.length + ' / 3 packed. ' + (has(packed,n) ? keepsakes[n] + ' · ' + meanings[n] : 'Belonging removed. Choose another if you like.');
    }
  }
  else if (stage === 3) {
    toggle(recalled,n,3);
    feedback.innerHTML = recalled.length + ' / 3 belongings opened. ' + (has(recalled,n) ? meanings[n] : 'Memory closed. Open all three to continue.');
  }
  else if (stage === 4) {
    if (!has(newMemories,n) && newMemories.length === 3) {
      feedback.innerHTML = '3 / 3 new memories. Remove one to make room for another.';
    }
    else {
      toggle(newMemories,n,3);
      feedback.innerHTML = newMemories.length + ' / 3 new memories. ' + (has(newMemories,n) ? freshText[n] : 'Memory removed. Choose another if you like.');
    }
  }
  else if (stage === 5) {
    if (finalMemory === n && finalKind === kind) {
      finalMemory = -1;
      finalKind = -1;
      feedback.innerHTML = 'Choose either side of your memory atlas to revisit a moment.';
    }
    else {
      finalMemory = n;
      finalKind = kind;
      feedback.innerHTML = kind === 0 ? meanings[n] : freshText[n];
    }
  }
  renderChoices();
}
// Canvas coordinates are scaled to the drawing grid, as in Class 11.
canvas.addEventListener('click', function(event) {
  const bounds = canvas.getBoundingClientRect();
  const x = (event.clientX - bounds.left) * (canvas.width / bounds.width);
  const y = (event.clientY - bounds.top) * (canvas.height / bounds.height);
  if (stage === 1) {
    for (let i = 0; i < packed.length; i++) {
      let center = 285 + i * 115;
      if (x >= center - 46 && x <= center + 46 && y >= 195 && y <= 305) {
        choose(packed[i], 0);
        return;
      }
    }
  }
  else if (stage === 5) {
    for (let i = 0; i < 3; i++) {
      let cy = finalY(i);
      if ((x-215)*(x-215)+(y-cy)*(y-cy) <= 48*48) {
        choose(packed[i],0); return;
      }
      if ((x-585)*(x-585)+(y-cy)*(y-cy) <= 48*48) {
        choose(newMemories[i],1); return;
      }
    }
  }
});
// Memories converge gently from above and below towards the central home.
function finalY(i) {
  let offset = 36 - frame * .6;
  if (offset < 0) offset = 0;
  return 110 + i * 130 + (i - 1) * offset;
}
// Two Canadian memories explicitly maintain contact with home.
// Count those choices, not a user's personality; the other choices build local routines.
function endingIndex() {
  let connections = 0;
  for (let i = 0; i < newMemories.length; i++) {
    if (newMemories[i] === 5 || newMemories[i] === 6) connections++;
  }
  if (connections === 2) return 0;
  if (connections === 1) return 1;
  return 2;
}
const endingNames = ['Carrying home','Between two worlds','Making somewhere new'];
const endingLines = ['Calls and games keep familiar relationships close while a new routine takes shape.','A familiar connection and new routines share the space. Neither home replaces the other.','New routines are taking root, while the belongings you carried still connect you to Karachi.'];
const endingCenters = [320,400,480];
function show() {
  clearInterval(timer);
  frame=0;
  if(stage!==4)warmth=0;
  if(stage===5)ending=endingIndex();
  canvas.setAttribute('aria-label', 'Illustration: ' + chapter[stage] + '. Memory choices and descriptions are also available as buttons.');
  canvas.className=(stage===1||stage===5)?'interactive':'';
  document.getElementById('canvasHint').innerHTML=stage===1?'Tap a packed object to remove it.':stage===5?'Tap a memory circle on either side to revisit it.':' ';
  document.getElementById('atlasLabels').style.display=stage===5?'flex':'none';
  document.getElementById('page').className=stage<2?'warm':stage<5?'cool':'blend';
  document.getElementById('chapter').innerHTML='0'+(stage+1)+' / 06 · '+chapter[stage];
  document.getElementById('title').innerHTML=titles[stage];
  document.getElementById('subtitle').innerHTML=stage===0?'From Karachi to Canada · A story of student life, distance and belonging.':'Karachi, Pakistan → University life in Canada';
  document.getElementById('label').innerHTML=chapter[stage];
  document.getElementById('prompt').innerHTML=prompts[stage];
  document.getElementById('instruction').innerHTML=instructions[stage];
  document.getElementById('location').innerHTML=chapter[stage]+' · MEMORY ATLAS';
  document.getElementById('figure').innerHTML='FIG. 0'+(stage+1);
  document.getElementById('quote').innerHTML='“'+quotes[stage]+'”';
  let steps=document.getElementById('progress').getElementsByTagName('span');
  for(let i=0;i<steps.length;i++) {
    steps[i].className='';
    if(i===stage)steps[i].className='active';
  }
  const next=['Pack your suitcase','Close suitcase · Depart','Arrive in Canada','Make a new memory','Reveal your two homes','Begin again'];
  advance.innerHTML=next[stage];
  feedback.innerHTML='Choose a memory to reveal its story.';
  if(stage===1)feedback.innerHTML='0 / 3 packed. Earlier memories are marked; you can pack any three.';
  if(stage===3)feedback.innerHTML='0 / 3 belongings opened. Select each keepsake to recall its memory.';
  if(stage===4)feedback.innerHTML='0 / 3 new memories. Choose three moments to continue.';
  if(stage===5) {
    document.getElementById('title').innerHTML=endingNames[ending];
    document.getElementById('prompt').innerHTML=endingLines[ending];
    feedback.innerHTML='Choose a keepsake or new memory to revisit its story.';
  }
  if(stage===2) {
    remaining=8;
    feedback.innerHTML='Arrival in '+remaining+' seconds';
    timer=setInterval(function() {
      remaining--;if(remaining<=0) {
        remaining=0;clearInterval(timer);feedback.innerHTML='Your new chapter is ready.';renderChoices();
      }
      else feedback.innerHTML='Arrival in '+remaining+' seconds';
    },1000);
  }
  buildChoices();
}
function restart() {
  stage=0;
  seen=[];
  packed=[];
  recalled=[];
  newMemories=[];
  finalKind=-1;
  finalMemory=-1;
  show();
}
advance.addEventListener('click',function() {
  if(advance.style.display === 'none') return;
  if(stage===5)restart();else {
    stage++;show();
  }
});
document.getElementById('restart').addEventListener('click',restart);
// Canvas illustrations use only rectangles, paths, circles and transforms.
function rect(x,y,w,h,c) {
  ctx.fillStyle=c;
  ctx.fillRect(x,y,w,h);
}
function circle(x,y,r,c) {
  ctx.fillStyle=c;
  ctx.beginPath();
  ctx.arc(x,y,r,0,Math.PI*2);
  ctx.fill();
}
function line(x,y,x2,y2,c,w) {
  ctx.strokeStyle=c;
  ctx.lineWidth=w;
  ctx.beginPath();
  ctx.moveTo(x,y);
  ctx.lineTo(x2,y2);
  ctx.stroke();
}
function ring(x,y,r,c,w) {
  ctx.strokeStyle=c;
  ctx.lineWidth=w;
  ctx.beginPath();
  ctx.arc(x,y,r,0,Math.PI*2);
  ctx.stroke();
}
function triangle(x,y,x2,y2,x3,y3,c) {
  ctx.fillStyle=c;
  ctx.beginPath();
  ctx.moveTo(x,y);
  ctx.lineTo(x2,y2);
  ctx.lineTo(x3,y3);
  ctx.fill();
}
function icon(n,x,y,scale,kind) {
  ctx.save();
  ctx.translate(x,y);
  // symbolic illustrations, not imported assets
  if(kind===1) {
    if(n===6) {
      icon(5,0,0,scale,0);
    }
    else if(n===7) {
      line(-scale*.85,0,scale*.85,0,'#e5d4b8',5);
      rect(-scale,-scale*.55,scale*.28,scale*1.1,'#344d58');
      rect(-scale*.72,-scale*.38,scale*.20,scale*.76,'#344d58');
      rect(scale*.52,-scale*.38,scale*.20,scale*.76,'#344d58');
      rect(scale*.72,-scale*.55,scale*.28,scale*1.1,'#344d58');
    }
    else if(n===5) {
      rect(-scale*.48,-scale,scale*.96,scale*2,'#405b65');
      rect(-scale*.34,-scale*.76,scale*.68,scale*1.4,'#a9c7c5');
      circle(0,scale*.8,scale*.09,'#e5d4b8');
    }
    else if(n===0) {
      for(let j=0;j<6;j++) {
        ctx.save();
        ctx.rotate(j*Math.PI/3);
        line(0,0,0,-scale,'#dceef5',3);
        line(0,-scale*.65,scale*.2,-scale*.8,'#dceef5',2);
        ctx.restore();
      }
    }
    else if(n===1) {
      circle(-scale*.3,-scale*.2,scale*.35,'#d7a778');
      circle(scale*.35,-scale*.15,scale*.35,'#f3d6aa');
      rect(-scale*.7,scale*.2,scale*1.4,scale*.5,'#648c84');
    }
    else if(n===2) {
      rect(-scale,-scale*.65,scale*2,scale*1.3,'#a56a4c');
      rect(-scale*.8,-scale*.45,scale*1.6,scale*.9,'#ebdcc2');
      line(0,-scale*.45,0,scale*.45,'#a56a4c',2);
    }
    else if(n===3) {
      rect(-scale*.7,-scale*.45,scale*1.2,scale,'#e1b181');
      ring(scale*.6,0,scale*.35,'#e1b181',4);
      rect(-scale*.9,scale*.6,scale*1.8,3,'#efe5cf');
    }
    else {
      circle(0,0,scale,'#b97e58');
      circle(0,0,scale*.7,'#eed2a1');
      for(let j=0;j<4;j++)circle(-scale*.45+j*scale*.3,0,scale*.12,'#6e8050');
    }
  }
  else if(n===0) {
    rect(-scale,-scale*.8,scale*2,scale*1.6,'#a86f46');
    rect(-scale*.8,-scale*.6,scale*1.6,scale*1.2,'#f0d4a3');
    circle(-scale*.35,-scale*.15,scale*.22,'#795746');
    circle(scale*.35,-scale*.15,scale*.22,'#795746');
    rect(-scale*.6,scale*.1,scale*1.2,scale*.35,'#638175');
  }
  else if(n===1) {
    rect(-scale*.7,-scale*.45,scale*1.2,scale,'#d2a66d');
    ring(scale*.65,0,scale*.32,'#d2a66d',4);
    rect(-scale*.9,scale*.65,scale*1.8,3,'#efe5cf');
  }
  else if(n===2) {
    circle(-scale*.55,-scale*.35,scale*.31,'#d9ad7d');
    circle(scale*.55,-scale*.35,scale*.31,'#e8c6a0');
    circle(0,-scale*.60,scale*.32,'#c38f65');
    rect(-scale*.88,scale*.04,scale*.66,scale*.75,'#536d5c');
    rect(scale*.22,scale*.04,scale*.66,scale*.75,'#687e88');
    rect(-scale*.33,-scale*.20,scale*.66,scale*.95,'#a66c50');
  }
  else if(n===3) {
    circle(0,0,scale,'#efe0c0');
    circle(0,0,scale*.78,'#c99959');
    for(let j=0;j<8;j++) {
      circle(-scale*.48+(j%4)*scale*.3,-scale*.3+Math.floor(j/4)*scale*.55,scale*.12,'#f1d7a0');
    }
    circle(scale*.2,0,scale*.3,'#8a6543');
  }
  else if(n===4) {
    rect(-scale,-scale*.7,scale*2,scale*1.4,'#536d5c');
    rect(-scale*.8,-scale*.5,scale*1.6,scale,'#e9dab7');
    line(0,-scale*.5,0,scale*.5,'#536d5c',2);
  }
  else if(n===5) {
    rect(-scale*.8,-scale*.4,scale*1.6,scale*.8,'#3f5058');
    circle(-scale*.65,scale*.3,scale*.35,'#3f5058');
    circle(scale*.65,scale*.3,scale*.35,'#3f5058');
    line(-scale*.65,0,-scale*.25,0,'#ead8b4',3);
    line(-scale*.45,-scale*.2,-scale*.45,scale*.2,'#ead8b4',3);
    circle(scale*.45,-scale*.1,scale*.1,'#d9a46d');
    circle(scale*.7,scale*.15,scale*.1,'#d9a46d');
  }
  else if(n===6) {
    rect(-scale,-scale*.2,scale*2,scale*.65,'#596d70');
    rect(-scale*.55,-scale*.65,scale*1.1,scale*.5,'#596d70');
    rect(-scale*.4,-scale*.55,scale*.8,scale*.3,'#c9d8d5');
    circle(-scale*.6,scale*.5,scale*.23,'#3c3937');
    circle(scale*.6,scale*.5,scale*.23,'#3c3937');
  }
  else if(n===7) {
    rect(-scale*.52,-scale*.4,scale*1.04,scale*1.3,'#65776d');
    circle(0,-scale*.65,scale*.45,'#65776d');
    circle(0,-scale*.65,scale*.29,'#344d43');
    line(-scale*.13,-scale*.4,-scale*.19,scale*.12,'#e9dbc0',2);
    line(scale*.13,-scale*.4,scale*.19,scale*.12,'#e9dbc0',2);
    line(-scale*.55,-scale*.3,-scale*.95,scale*.55,'#65776d',scale*.4);
    line(scale*.55,-scale*.3,scale*.95,scale*.55,'#65776d',scale*.4);
    line(0,-scale*.3,0,scale*.75,'#d6c5a7',2);
  }
  else {
    circle(0,0,scale,'#45565a');
    ring(0,0,scale*.72,'#9ba9a0',2);
    circle(0,0,scale*.24,'#d6aa76');
  }
  ctx.restore();
}
// Draw the actual packed object, rather than the experience it represents.
function keepsakeIcon(n,x,y,scale) {
  ctx.save();
  ctx.translate(x,y);
  if(n===2) {
    rect(-scale,-scale*.8,scale*2,scale*1.6,'#f5e6cb');
    rect(-scale*.84,-scale*.65,scale*1.68,scale*1.05,'#91a49c');
    icon(2,0,-scale*.1,scale*.68,0);
  }
  else if(n===3) {
    rect(-scale*.75,-scale,scale*1.5,scale*2,'#985b46');
    rect(-scale*.53,-scale*.8,scale*1.06,scale*1.55,'#eee0ba');
    ring(0,-scale*.48,scale*.24,'#a57c58',2);
    line(-scale*.35,-scale*.48,-scale*.35,-scale*.15,'#a57c58',2);
    for(let j=0;j<3;j++)line(-scale*.32,-scale*.08+j*scale*.24,scale*.32,-scale*.08+j*scale*.24,'#a57c58',2);
  }
  else if(n===6) {
    ring(0,-scale*.55,scale*.35,'#d6c8ab',4);
    rect(-scale*.15,-scale*.2,scale*.3,scale*1.1,'#666f70');
    rect(0,scale*.45,scale*.42,scale*.2,'#666f70');
    rect(0,scale*.75,scale*.35,scale*.2,'#666f70');
  }
  else if(n===8) {
    ring(0,-scale*.1,scale*.75,'#45565a',5);
    rect(-scale*.85,-scale*.05,scale*.38,scale*.9,'#45565a');
    rect(scale*.47,-scale*.05,scale*.38,scale*.9,'#45565a');
  }
  else {
    icon(n,0,0,scale,0);
  }
  ctx.restore();
}
function room(warm) {
  rect(0,0,800,480,warm?'#c9a87f':'#748a9a');
  rect(0,365,800,115,warm?'#82644e':'#465964');
  for(let i=0;i<8;i++)line(i*115,365,i*150-120,480,warm?'#a17b56':'#627580',2);
  rect(60,52,310,270,'#513e35');
  rect(72,64,286,246,warm?'#eac799':'#344e68');
  if(warm) {
    circle(290,115,34,'#f6e1aa');
    for(let i=0;i<6;i++) {
      let x=76+i*48;
      rect(x,220-i%3*20,43,90+i%3*20,'#a78965');
      rect(x+8,235-i%3*20,10,20,'#ead1a5');
    }
  }
  else {
    for(let i=0;i<7;i++) {
      let x=77+i*39;
      rect(x,180+i%3*20,34,130-i%3*20,'#51677a');
      for(let j=0;j<3;j++)rect(x+8,205+j*27,7,10,'#b6c5b6');
    }
    for(let i=0;i<40;i++)circle(78+(i*53)%272,70+(i*39+frame*.6)%228,1+i%3*.4,'#e2edf2');
  }
  line(215,63,215,310,'#513e35',8);
  line(72,187,358,187,'#513e35',8);
  rect(470,278,270,18,'#664d3d');
  rect(490,296,15,140,'#664d3d');
  rect(710,296,15,140,'#664d3d');
  rect(560,76,125,95,'#654c3b');
  rect(568,84,109,79,warm?'#e1c197':'#b5c1c2');
  triangle(580,150,620,106,663,150,'#758878');
  rect(450,350,200,62,warm?'#866d57':'#687b83');
  rect(462,410,10,55,'#59483b');
  rect(628,410,10,55,'#59483b');
  if(warm) {
    icon(1,520,250,23,0);
    icon(0,650,244,27,0);
    for(let i=0;i<12;i++)rect(80+i*18,410,10,6,'#c6a57b');
  }
  else {
    icon(4,670,249,25,0);
  }
}
function draw() {
  frame++;
  ctx.clearRect(0,0,800,480);
  if(stage===0) {
    room(true);
    for(let i=0;i<seen.length;i++) {
      let x=65+i*82;
      circle(x,440,24+Math.sin(frame*.05+i)*3,'#f1d8aa');
      icon(seen[i],x,440,15,0);
    }
  }
  else if(stage===1) {
    rect(0,0,800,480,'#c3a182');
    for(let i=0;i<12;i++)line(0,i*45,800,i*45,'#cfb295',1);
    rect(145,105,510,300,'#76503a');
    rect(156,116,488,278,'#a67650');
    rect(175,136,450,238,'#dbc3a3');
    rect(190,151,420,208,'#c3a17d');
    ring(400,93,34,'#76503a',10);
    rect(205,151,18,208,'#8f6a4d');
    rect(577,151,18,208,'#8f6a4d');
    for(let i=0;i<3;i++) {
      let x=285+i*115;
      rect(x-46,195,92,110,'#e6d4b8');
      if(i<packed.length)keepsakeIcon(packed[i],x,250,34);
      else ring(x,250,18,'#a88d70',2);
    }
  }
  else if(stage===2) {
    rect(0,0,800,480,'#394c60');
    rect(145,35,510,410,'#e5ddd0');
    rect(166,53,468,374,'#5f809c');
    rect(166,53,468,175,'#8296a5');
    circle(540,140,46,'#f0c688');
    for(let i=0;i<7;i++) {
      let x=190+(i*83+frame*.8)%360;
      let y=285+(i%3)*28;
      circle(x,y,25,'#dbe1df');
      circle(x+23,y+4,21,'#e2e6e1');
    }
    triangle(210,365,585,255,515,366,'#cad1d1');
    rect(0,0,145,480,'#394c60');
    rect(655,0,145,480,'#394c60');
    rect(145,0,510,35,'#394c60');
    rect(145,445,510,35,'#394c60');
  }
  else if(stage===3||stage===4) {
    room(false);
    let goal=stage===3?recalled.length:recalled.length+newMemories.length;
    if(warmth<goal) { warmth+=.035; if(warmth>goal)warmth=goal; }
    if(warmth>goal) { warmth-=.035; if(warmth<goal)warmth=goal; }
    rect(0,0,800,480,'rgba(242,178,92,'+(warmth*.065)+')');
    for(let i=0;i<recalled.length;i++) {
      let x=90+i*110;
      circle(x,396,34+Math.sin(frame*.04+i)*3,'#e5cb9f');
      keepsakeIcon(recalled[i],x,396,24);
    }
    if(stage===4) {
      for(let i=0;i<newMemories.length;i++) {
        let x=500+i*110;
        circle(x,396,34+Math.sin(frame*.04+i)*3,'#536f7c');
        icon(newMemories[i],x,396,24,1);
      }
    }
  }
  else {
    let center=endingCenters[ending];
    // More space for the narrative emphasis; both sets of memories remain visible.
    let split=800-center;
    rect(0,0,split,480,'#b58d64');
    rect(split,0,800-split,480,'#708c9e');
    circle(center,240,120,'#d8c3a0');
    ring(center,240,139+Math.sin(frame*.025)*4,'#f1e2c8',2);
    for(let i=0;i<3;i++) {
      let y=finalY(i);
      line(215,y,center,240,'#e8d4b4',2);
      line(585,y,center,240,'#dce5df',2);
      circle(215,y,48,'#ead5b3');
      circle(585,y,48,'#536f7c');
      keepsakeIcon(packed[i],215,y,30);
      icon(newMemories[i],585,y,30,1);
      if(finalKind===0&&finalMemory===packed[i])ring(215,y,53,'#fff5db',4);
      if(finalKind===1&&finalMemory===newMemories[i])ring(585,y,53,'#fff5db',4);
    }
    circle(center,240,54,'#f5e6cb');
    triangle(center-45,230,center,188,center+45,230,'#567466');
    rect(center-35,230,70,48,'#567466');
    rect(center-9,246,18,32,'#e9d1a6');
  }
  requestAnimationFrame(draw);
}
show();
requestAnimationFrame(draw);
