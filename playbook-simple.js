/* Windsong Pickleball — animated doubles playbook, warm-ups, stretches and drills.
   Everything is drawn as SVG + SMIL animation (no external images). */
(function(){
"use strict";
const NS = "http://www.w3.org/2000/svg";

/* ================= COURT SCENES ================= */
// Court (top-down): x 20..420, y 20..200, net x=220, kitchen 156..284.
// Team A (green) on the left, Team B (blue) on the right.
function court(){
  return `
  <rect x="4" y="4" width="432" height="212" rx="10" fill="#2e7d4f"/>
  <rect x="20" y="20" width="400" height="180" fill="#3a9a63" stroke="#fff" stroke-width="2.5"/>
  <rect x="156" y="20" width="128" height="180" fill="#e9b949" opacity=".55"/>
  <line x1="156" y1="20" x2="156" y2="200" stroke="#fff" stroke-width="2.5"/>
  <line x1="284" y1="20" x2="284" y2="200" stroke="#fff" stroke-width="2.5"/>
  <line x1="20" y1="110" x2="156" y2="110" stroke="#fff" stroke-width="2.5"/>
  <line x1="284" y1="110" x2="420" y2="110" stroke="#fff" stroke-width="2.5"/>
  <line x1="220" y1="12" x2="220" y2="208" stroke="#fff" stroke-width="4"/>
  <line x1="220" y1="12" x2="220" y2="208" stroke="#15231b" stroke-width="1" stroke-dasharray="2 3" opacity=".5"/>`;
}
function kt(kf){ return kf.map(k=>+k[0].toFixed(4)).join(";"); }
function moveAnim(kf, dur, dx=0, dy=0){
  return `<animateTransform attributeName="transform" type="translate" dur="${dur}s" repeatCount="indefinite"
    keyTimes="${kt(kf)}" values="${kf.map(k=>`${k[1]+dx},${k[2]+dy}`).join(";")}"/>`;
}
function player(p, dur){
  const col = p.team==="A" ? "#0f5132" : "#2456a6";
  const ring = p.team==="A" ? "#7ed957" : "#8fb6ff";
  return `<g>${moveAnim(p.kf,dur)}
    <circle r="12" fill="${col}" stroke="${ring}" stroke-width="3"/>
    <text y="4.5" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${p.label}</text></g>`;
}
function ball(kf, dur){
  // kf: [t,x,y,h] — h = height 0..1 (draws a shadow on the court and lifts the ball)
  const sh = `<g>${moveAnim(kf,dur)}<ellipse rx="5" ry="2.5" fill="#000" opacity=".25"/></g>`;
  const b = `<g>${moveAnim(kf.map(k=>[k[0],k[1],k[2]-k[3]*26]),dur)}
     <circle r="5" fill="#d4f25c" stroke="#8aa61f" stroke-width="1.2">
      <animate attributeName="r" dur="${dur}s" repeatCount="indefinite" keyTimes="${kt(kf)}" values="${kf.map(k=>(5+k[3]*3).toFixed(1)).join(";")}"/>
     </circle></g>`;
  return sh + b;
}
function rope(a, b, dur){
  const vals = (i)=> a.kf.map((k,j)=> (i===0? k[1] : i===1? k[2] : i===2? b.kf[j][1] : b.kf[j][2])).join(";");
  return `<line stroke="#ffcf3f" stroke-width="2.5" stroke-dasharray="5 4" opacity=".9">
    ${["x1","y1","x2","y2"].map((at,i)=>`<animate attributeName="${at}" dur="${dur}s" repeatCount="indefinite" keyTimes="${kt(a.kf)}" values="${vals(i)}"/>`).join("")}
  </line>`;
}
function captions(caps, dur){
  // caps: [t0,t1,text] — fades a caption pill in for that slice of the loop
  const e=0.002;
  return caps.map(([a,b,txt])=>{
    let ks, vs;
    if(a<=0&&b>=1){ ks=[0,1]; vs=[1,1]; }
    else if(a<=0){ ks=[0,b,b+e,1]; vs=[1,1,0,0]; }
    else if(b>=1){ ks=[0,a-e,a,1]; vs=[0,0,1,1]; }
    else { ks=[0,a-e,a,b,b+e,1]; vs=[0,0,1,1,0,0]; }
    return `<g opacity="${a<=0?1:0}"><animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" keyTimes="${ks.map(v=>+v.toFixed(4)).join(";")}" values="${vs.join(";")}"/>
      <rect x="40" y="186" width="360" height="26" rx="13" fill="#15231b" opacity=".82"/>
      <text x="220" y="203.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">${txt}</text></g>`;
  }).join("");
}
function zone(x,y,w,h,label,col="#ffcf3f"){
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${col}" opacity=".28" stroke="${col}" stroke-dasharray="4 3"/>`+
    (label?`<text x="${x+w/2}" y="${y+h/2+4}" text-anchor="middle" font-size="10" font-weight="800" fill="#15231b" opacity=".8">${label}</text>`:"");
}
function scene(s){
  const ps = s.players.map(p=>player(p,s.dur)).join("");
  const ropes = (s.ropes||[]).map(([i,j])=>rope(s.players[i],s.players[j],s.dur)).join("");
  return `<svg viewBox="0 0 440 220" class="anim" role="img" aria-label="${s.title}">${court()}${s.extra||""}${ropes}${ps}${s.ball?ball(s.ball,s.dur):""}${captions(s.caps||[],s.dur)}</svg>`;
}

// Common positions
const A_BASE_T=[40,65], A_BASE_B=[40,155], A_KIT_T=[145,65], A_KIT_B=[145,155];
const B_BASE_T=[400,65], B_BASE_B=[400,155], B_KIT_T=[295,65], B_KIT_B=[295,155];

const DOUBLES = [
 { id:"first3", title:"1 · The first three shots", dur:9,
   why:"Pickleball's two-bounce rule decides who gets to the net first. The receiving team gets there free — the serving team has to earn it.",
   tips:["Serve deep, then <b>stay back</b> — the return must bounce.","Returner: hit it <b>deep and high</b>, then walk up to the kitchen line.","Receiver's partner starts <b>at the kitchen line</b>.","Serving team only moves up after a good third shot."],
   players:[
     {label:"A1",team:"A",kf:[[0,40,155],[0.30,40,155],[0.55,40,150],[0.75,95,150],[1,145,155]]},
     {label:"A2",team:"A",kf:[[0,40,65],[0.30,40,65],[0.55,45,70],[0.75,95,70],[1,145,65]]},
     {label:"B1",team:"B",kf:[[0,400,65],[0.18,400,65],[0.30,395,62],[0.55,295,65],[1,295,65]]},
     {label:"B2",team:"B",kf:[[0,295,155],[1,295,155]]}],
   ball:[[0,40,155,0.2],[0.08,230,100,1],[0.15,360,70,0],[0.20,395,62,0.3],[0.30,220,90,1.2],[0.42,70,140,0],[0.50,45,150,0.3],[0.62,200,110,0.9],[0.72,265,120,0],[0.80,268,122,0.15],[1,268,122,0]],
   caps:[[0,0.2,"Serve: deep & diagonal"],[0.2,0.48,"Return deep — returner runs up"],[0.48,0.75,"3rd shot: soft drop into the kitchen"],[0.75,1,"Now everyone is at the net ✔"]] },

 { id:"drop", title:"2 · Third-shot drop & walk in", dur:7,
   why:"A soft drop lands in the kitchen and forces the net team to hit up — that's your green light to move forward.",
   tips:["Lift the ball with a <b>slow, long</b> swing — like a long dink.","Aim to land it <b>in the kitchen</b>, not over-the-net speed.","If it's good: <b>step in together</b>. If it floats: stop and split-step.","Bad drop? Hit a 5th-shot drop. Patience."],
   players:[
     {label:"A1",team:"A",kf:[[0,45,150],[0.25,45,150],[0.55,100,150],[0.75,100,150],[1,145,155]]},
     {label:"A2",team:"A",kf:[[0,45,70],[0.25,45,70],[0.55,100,70],[0.75,100,70],[1,145,65]]},
     {label:"B1",team:"B",kf:[[0,295,65],[1,295,65]]},
     {label:"B2",team:"B",kf:[[0,295,155],[0.35,292,130],[0.45,292,128],[1,295,155]]}],
   ropes:[[0,1]],
   ball:[[0,45,150,0.2],[0.18,200,125,1.1],[0.30,262,128,0],[0.40,290,130,0.2],[0.52,220,120,0.4],[0.62,170,120,0],[0.70,105,145,0.15],[0.85,200,140,0.35],[1,250,150,0]],
   extra: zone(156,20,64,180,"")+zone(220,20,64,180,"LAND HERE"),
   caps:[[0,0.3,"Soft drop arcs into the kitchen"],[0.3,0.6,"Opponent must hit UP → step in"],[0.6,0.85,"Split-step when they hit"],[0.85,1,"Reset again & finish at the line"]] },

 { id:"rope", title:"3 · Move like you're tied by a rope", dur:6,
   why:"The gap between partners is where points are lost. Slide together toward the ball so the middle is always covered.",
   tips:["Stay ~8 ft apart, <b>shift as one</b> toward the ball's side.","Ball wide right → both slide right. The far partner covers the middle.","Never leave a hole down the middle.","Move up and back <b>together</b> too."],
   players:[
     {label:"A1",team:"A",kf:[[0,145,140],[0.25,145,175],[0.5,145,140],[0.75,145,105],[1,145,140]]},
     {label:"A2",team:"A",kf:[[0,145,80],[0.25,145,118],[0.5,145,80],[0.75,145,45],[1,145,80]]},
     {label:"B1",team:"B",kf:[[0,295,65],[1,295,65]]},
     {label:"B2",team:"B",kf:[[0,295,155],[1,295,155]]}],
   ropes:[[0,1]],
   ball:[[0,295,110,0.3],[0.2,180,185,0.4],[0.25,150,182,0.2],[0.45,260,100,0.4],[0.5,290,95,0.2],[0.7,175,35,0.4],[0.75,150,38,0.2],[1,295,110,0.3]],
   caps:[[0,0.48,"Ball wide → BOTH slide that way"],[0.48,1,"Other side → slide back together"]] },

 { id:"middle", title:"4 · Middle ball: forehand takes it", dur:6,
   why:"Most missed balls go right between two partners who both hesitate. Agree the rule before the game.",
   tips:["Default: the player with the <b>forehand in the middle</b> takes it.","Whoever hit the last shot often has the better angle — agree in advance.","<b>Call it early</b>: \"Mine!\" / \"Yours!\"","Opponents love the middle — so do you: aim there when in doubt."],
   players:[
     {label:"A1",team:"A",kf:[[0,145,155],[0.35,145,150],[1,145,155]]},
     {label:"A2",team:"A",kf:[[0,145,65],[0.30,145,65],[0.45,150,100],[0.6,150,100],[1,145,65]]},
     {label:"B1",team:"B",kf:[[0,295,65],[1,295,65]]},
     {label:"B2",team:"B",kf:[[0,295,155],[1,295,155]]}],
   ball:[[0,290,110,0.4],[0.35,170,108,0.4],[0.45,155,104,0.35],[0.7,300,112,0.5],[1,290,110,0.4]],
   extra: `<g opacity="0"><animate attributeName="opacity" dur="6s" repeatCount="indefinite" keyTimes="0;0.3;0.32;0.62;0.64;1" values="0;0;1;1;0;0"/>
     <rect x="160" y="70" width="58" height="22" rx="11" fill="#ffcf3f"/><text x="189" y="85" text-anchor="middle" font-size="12" font-weight="900" fill="#15231b">MINE!</text></g>`,
   caps:[[0,0.3,"Ball down the middle…"],[0.3,0.7,"Forehand-middle player calls & takes it"],[0.7,1,"Return to the middle of the opponents"]] },

 { id:"dink", title:"5 · Cross-court dinks", dur:7,
   why:"Cross-court dinks travel over the low middle of the net (34\") and give you more court to land in — safer and harder to attack.",
   tips:["Dink <b>diagonally</b> — longer distance, lower net.","Soft grip (3/10), paddle out front, lift from the shoulder.","Keep it <b>low</b> — make them hit up.","Patience: wait for a ball above the net before attacking."],
   players:[
     {label:"A1",team:"A",kf:[[0,145,155],[1,145,155]]},
     {label:"A2",team:"A",kf:[[0,145,65],[1,145,65]]},
     {label:"B1",team:"B",kf:[[0,295,65],[1,295,65]]},
     {label:"B2",team:"B",kf:[[0,295,155],[1,295,155]]}],
   ball:[[0,150,150,0.15],[0.12,220,110,0.6],[0.22,272,72,0],[0.26,290,68,0.15],[0.38,220,110,0.6],[0.48,168,150,0],[0.52,150,152,0.15],[0.64,220,110,0.6],[0.74,272,72,0],[0.78,290,68,0.15],[0.9,220,110,0.6],[1,150,150,0.15]],
   extra: `<line x1="150" y1="155" x2="290" y2="65" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 5" opacity=".7"/>`,
   caps:[[0,0.5,"Diagonal = longer + lower net"],[0.5,1,"Land it in the kitchen, every time"]] },

 { id:"attack", title:"6 · Pop-up? Attack the feet", dur:6,
   why:"A dink that floats high is a gift. Put it away — downward, at the feet or the hip of the paddle side, never at the head.",
   tips:["Attack only balls <b>above the net</b> height.","Hit <b>down</b>, at the feet or between them.","Defending? Paddle up, <b>block soft</b> back into the kitchen.","Respect the kitchen line after the shot — no follow-through step in."],
   players:[
     {label:"A1",team:"A",kf:[[0,145,155],[0.45,148,150],[1,145,155]]},
     {label:"A2",team:"A",kf:[[0,145,65],[1,145,65]]},
     {label:"B1",team:"B",kf:[[0,295,65],[1,295,65]]},
     {label:"B2",team:"B",kf:[[0,295,155],[0.55,298,160],[1,295,155]]}],
   ball:[[0,290,150,0.15],[0.25,215,152,1.4],[0.4,160,150,1.2],[0.55,285,160,0],[0.6,330,170,0.1],[1,330,170,0]],
   extra: zone(282,145,34,28,"FEET","#ff6b6b"),
   caps:[[0,0.38,"Ball pops up high…"],[0.38,0.6,"Hit DOWN at the feet"],[0.6,1,"Point! (Defenders: block soft)"]] },

 { id:"lob", title:"7 · Lobbed? Switch!", dur:7,
   why:"When a lob goes over your partner, the player on the diagonal usually has the easier run. Swap sides and keep both halves covered.",
   tips:["Lobbed player calls <b>\"Switch!\"</b> and slides across.","Diagonal partner runs back for the ball.","Hit a soft drop or high lob back — then return to the net together.","Prevention: keep dinks low so lobs are hard to set up."],
   players:[
     {label:"A1",team:"A",kf:[[0,145,155],[0.3,140,150],[0.6,70,85],[0.8,70,85],[1,145,155]]},
     {label:"A2",team:"A",kf:[[0,145,65],[0.3,145,70],[0.6,145,150],[0.8,145,150],[1,145,65]]},
     {label:"B1",team:"B",kf:[[0,295,65],[1,295,65]]},
     {label:"B2",team:"B",kf:[[0,295,155],[1,295,155]]}],
   ball:[[0,290,150,0.2],[0.3,170,90,1.6],[0.5,75,70,0],[0.6,72,84,0.25],[0.8,230,110,0.9],[1,268,120,0]],
   extra: `<g opacity="0"><animate attributeName="opacity" dur="7s" repeatCount="indefinite" keyTimes="0;0.25;0.27;0.6;0.62;1" values="0;0;1;1;0;0"/>
     <rect x="160" y="22" width="68" height="22" rx="11" fill="#ffcf3f"/><text x="194" y="37" text-anchor="middle" font-size="12" font-weight="900" fill="#15231b">SWITCH!</text></g>`,
   caps:[[0,0.3,"Lob goes over A2"],[0.3,0.62,"A1 runs the diagonal, A2 slides across"],[0.62,1,"Drop it back & rejoin at the net"]] },

 { id:"reset", title:"8 · Caught mid-court? Reset", dur:7,
   why:"The transition zone (\"no-man's land\") is where you get attacked. Don't swing big — stop, split-step, and block it soft into the kitchen.",
   tips:["<b>Split-step</b> as the opponent hits — be balanced, not running.","Paddle out front, <b>short block</b>, soft hands.","Aim the reset <b>into the kitchen</b>, then take a step in.","Repeat until you reach the line."],
   players:[
     {label:"A1",team:"A",kf:[[0,60,150],[0.25,100,150],[0.45,100,150],[0.7,125,150],[1,145,155]]},
     {label:"A2",team:"A",kf:[[0,60,70],[0.25,100,70],[0.45,100,70],[0.7,125,70],[1,145,65]]},
     {label:"B1",team:"B",kf:[[0,295,65],[1,295,65]]},
     {label:"B2",team:"B",kf:[[0,295,155],[1,295,155]]}],
   ropes:[[0,1]],
   ball:[[0,290,150,0.3],[0.25,110,148,0.25],[0.3,103,148,0.2],[0.5,250,130,0.2],[0.6,262,130,0],[0.7,292,150,0.15],[0.85,220,140,0.5],[1,180,140,0]],
   extra: zone(80,20,76,180,"NO-MAN'S LAND","#ff6b6b"),
   caps:[[0,0.3,"Hard ball at you in mid-court"],[0.3,0.6,"Split-step → soft block into kitchen"],[0.6,1,"Step in → repeat → at the line ✔"]] },

 { id:"poach", title:"9 · The poach (advanced)", dur:7,
   why:"When you see a weak, high ball heading to your partner's side, cross and volley it away. Your partner fills your old spot.",
   tips:["Poach balls that are <b>high and slow</b>, not hard drives.","Commit fully — half-poaches open both sides.","Partner <b>slides behind</b> to cover your vacated side.","Use it on the 3rd/5th shot when the opponents are back."],
   players:[
     {label:"A1",team:"A",kf:[[0,145,155],[0.35,145,155],[0.55,150,85],[0.75,150,85],[1,145,155]]},
     {label:"A2",team:"A",kf:[[0,145,65],[0.35,145,65],[0.55,140,150],[0.75,140,150],[1,145,65]]},
     {label:"B1",team:"B",kf:[[0,400,65],[1,400,65]]},
     {label:"B2",team:"B",kf:[[0,400,155],[1,400,155]]}],
   ball:[[0,395,150,0.2],[0.45,200,80,1],[0.55,155,82,0.9],[0.75,350,110,0],[1,420,110,0]],
   caps:[[0,0.35,"Weak ball floats to A2's side"],[0.35,0.6,"A1 crosses & volleys — A2 slides behind"],[0.6,1,"Winner down the middle"]] }
];

const DRILLS = [
 { id:"d-dink", title:"Cross-court dink rally · 3 min", dur:6,
   tips:["Two players, diagonal. Count consecutive dinks — beat your record.","Then switch to the other diagonal."],
   players:[{label:"P1",team:"A",kf:[[0,145,155],[1,145,155]]},{label:"P2",team:"B",kf:[[0,295,65],[1,295,65]]}],
   ball:[[0,150,150,0.15],[0.2,220,110,0.6],[0.38,272,72,0],[0.45,290,68,0.15],[0.65,220,110,0.6],[0.85,168,150,0],[1,150,150,0.15]],
   caps:[[0,1,"Count: 10 … 20 … 30 in a row!"]] },
 { id:"d-drop", title:"Drop & step · 5 min", dur:8,
   tips:["Feeder at the kitchen; worker starts at the baseline.","Every good drop = one step forward. Bad drop = one step back."],
   players:[{label:"W",team:"A",kf:[[0,40,110],[0.3,40,110],[0.5,85,110],[0.6,85,110],[0.8,125,110],[1,145,110]]},{label:"F",team:"B",kf:[[0,295,110],[1,295,110]]}],
   ball:[[0,290,110,0.2],[0.25,45,110,0.2],[0.4,255,110,0],[0.45,290,110,0.2],[0.6,90,110,0.2],[0.75,262,110,0],[0.8,290,110,0.2],[1,140,110,0.2]],
   extra: zone(220,20,64,180,"TARGET"),
   caps:[[0,0.5,"Good drop → step in"],[0.5,1,"Finish at the kitchen line"]] },
 { id:"d-hands", title:"Fast-hands volley battle · 2 min", dur:4,
   tips:["Both at the kitchen line, quick soft volleys at chest height.","Paddle up, short punches — no big swings."],
   players:[{label:"P1",team:"A",kf:[[0,145,110],[1,145,110]]},{label:"P2",team:"B",kf:[[0,295,110],[1,295,110]]}],
   ball:[[0,152,108,0.6],[0.125,288,112,0.6],[0.25,152,108,0.6],[0.375,288,112,0.6],[0.5,152,108,0.6],[0.625,288,112,0.6],[0.75,152,108,0.6],[0.875,288,112,0.6],[1,152,108,0.6]],
   caps:[[0,1,"Paddle up · soft hands · stay balanced"]] },
 { id:"d-serve", title:"Deep-serve targets · 3 min", dur:6,
   tips:["Put a towel in the back third of the box. 10 serves — count hits.","Aim deep and to the backhand side."],
   players:[{label:"S",team:"A",kf:[[0,40,150],[1,40,150]]}],
   ball:[[0,40,150,0.2],[0.3,230,100,1],[0.5,385,70,0],[0.55,400,68,0.1],[0.6,40,150,0.2],[0.9,230,95,1],[1,380,55,0]],
   extra: zone(355,25,60,80,"TARGET"),
   caps:[[0,1,"Deep = returner pinned at the baseline"]] }
];

/* ================= STICK-FIGURE EXERCISES ================= */
// Figure in a 120x110 box, ground at y=100. Hip at (60,58).
function limb(x,y,len,vals,dur,color="#0f5132",w=6,kt){
  return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y+len}" stroke="${color}" stroke-width="${w}" stroke-linecap="round">
    <animateTransform attributeName="transform" type="rotate" dur="${dur}s" repeatCount="indefinite" ${kt?`keyTimes="${kt}"`:""}
      values="${vals.map(a=>`${a} ${x} ${y}`).join(";")}"/></line>`;
}
function figure({legA=[0],legB=[0],armA=[0],armB=[0],body=[[0,0]],lean=[0],dur=2,kt=null,floor=true,extra=""}){
  const hip=[60,58], sh=[60,28];
  const bt = `<animateTransform attributeName="transform" type="translate" dur="${dur}s" repeatCount="indefinite" ${kt?`keyTimes="${kt}"`:""} values="${body.map(b=>b.join(",")).join(";")}"/>`;
  const torso = `<g><animateTransform attributeName="transform" type="rotate" dur="${dur}s" repeatCount="indefinite" ${kt?`keyTimes="${kt}"`:""} values="${lean.map(a=>`${a} ${hip[0]} ${hip[1]}`).join(";")}"/>
      <line x1="${hip[0]}" y1="${hip[1]}" x2="${sh[0]}" y2="${sh[1]}" stroke="#0f5132" stroke-width="7" stroke-linecap="round"/>
      <circle cx="60" cy="16" r="9" fill="#0f5132"/>
      ${limb(sh[0],sh[1]+2,26,armB,dur,"#2a6a46",5,kt)}${limb(sh[0],sh[1]+2,26,armA,dur,"#0f5132",5,kt)}</g>`;
  const legs = limb(hip[0],hip[1],40,legB,dur,"#2a6a46",6,kt)+limb(hip[0],hip[1],40,legA,dur,"#0f5132",6,kt);
  return `<svg viewBox="0 0 120 110" class="fig">${floor?`<line x1="8" y1="100" x2="112" y2="100" stroke="#cfd8c8" stroke-width="3" stroke-linecap="round"/>`:""}${extra}<g>${bt}${legs}${torso}</g></svg>`;
}
function holdRing(sec=30){
  return `<svg viewBox="0 0 44 44" class="ring"><circle cx="22" cy="22" r="18" fill="none" stroke="#e2e8dc" stroke-width="5"/>
    <circle cx="22" cy="22" r="18" fill="none" stroke="#1f8a4c" stroke-width="5" stroke-linecap="round" stroke-dasharray="113.1" transform="rotate(-90 22 22)">
      <animate attributeName="stroke-dashoffset" values="113.1;0" dur="${sec}s" repeatCount="indefinite"/></circle>
    <text x="22" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="#15231b">${sec}s</text></svg>`;
}
const WARMUP = [
 {name:"Leg swings (front–back)", reps:"10 each leg", tip:"Hold the fence for balance. Loosens hips & hamstrings.",
  svg: figure({legA:[35,-45,35], legB:[0], armA:[-20,25,-20], armB:[20,-20,20], dur:1.6})},
 {name:"Side leg swings", reps:"10 each leg", tip:"Swing across the body and out. Opens hips for side-to-side moves.",
  svg: figure({legA:[-30,35,-30], legB:[5], armA:[60], armB:[-60], dur:1.6})},
 {name:"Walking lunges", reps:"8 each side", tip:"Long step, back knee toward the floor, chest tall.",
  svg: figure({legA:[-30,0,30,0,-30], legB:[30,0,-30,0,30], body:[[0,10],[0,0],[0,10],[0,0],[0,10]], armA:[10], armB:[-10], dur:2.4})},
 {name:"Side shuffles", reps:"3 × baseline–sideline", tip:"Low athletic stance, don't cross your feet — it's your court movement.",
  svg: figure({legA:[-18,-8,-18], legB:[18,8,18], body:[[-28,4],[28,4],[-28,4]], armA:[35], armB:[-35], dur:1.8})},
 {name:"High knees", reps:"20 seconds", tip:"Light on the toes. Gets the heart rate up.",
  svg: figure({legA:[-80,0,0,0,-80], legB:[0,0,-80,0,0], armA:[40,-30,40], armB:[-30,40,-30], body:[[0,-2],[0,0],[0,-2],[0,0],[0,-2]], dur:1})},
 {name:"Arm circles + wrist rolls", reps:"10 forward, 10 back", tip:"Big slow circles, then roll the wrists. Shoulders & forearms ready.",
  svg: figure({armA:[0,360], armB:[180,540], dur:2})},
 {name:"Calf raises", reps:"15", tip:"Up on the toes, slow down. Protects the Achilles for quick starts.",
  svg: figure({body:[[0,0],[0,-8],[0,0]], armA:[10], armB:[-10], dur:1.4})},
 {name:"Split-step practice", reps:"10", tip:"Small hop landing on both feet as the 'opponent' hits. The #1 footwork habit.",
  svg: figure({legA:[-12,-22,-12], legB:[12,22,12], body:[[0,0],[0,-10],[0,4],[0,0]], kt:"0;0.4;0.7;1", armA:[-50], armB:[50], dur:1.2})}
];
const STRETCH = [
 {name:"Calf stretch", tip:"Hands on the fence, back leg straight, heel down.", lean:[-25], legA:[-20], legB:[28], armA:[-100], armB:[-95]},
 {name:"Hamstring hinge", tip:"Heel forward, toes up, hinge from the hips with a flat back.", lean:[-50], legA:[-28], legB:[6], armA:[-30], armB:[-20]},
 {name:"Quad pull", tip:"Hold your ankle behind you, knees together, stand tall.", lean:[0], legA:[0], legB:[55], armA:[-20], armB:[30]},
 {name:"Hip flexor lunge", tip:"Back knee down, push hips forward gently.", lean:[5], legA:[-45], legB:[70], armA:[0], armB:[0], body:[[0,14]]},
 {name:"Cross-body shoulder", tip:"Pull your paddle arm across the chest; switch.", lean:[0], legA:[-6], legB:[6], armA:[-90], armB:[-70]},
 {name:"Forearm / wrist", tip:"Arm straight, gently pull fingers back, then down.", lean:[0], legA:[-6], legB:[6], armA:[-90], armB:[-60]}
];

/* ================= RENDER ================= */
function tipsList(t){ return `<ul class="tl">${t.map(x=>`<li>${x}</li>`).join("")}</ul>`; }
function sceneCard(s, isDrill){
  return `<div class="pb">
    <div class="pb-h"><b>${s.title}</b></div>
    ${scene(s)}
    ${s.why?`<div class="small muted" style="margin:6px 2px">${s.why}</div>`:""}
    ${tipsList(s.tips)}
  </div>`;
}
function mount(){
  const dp=document.getElementById("playbook"), dr=document.getElementById("drills"), wu=document.getElementById("warmup"), st=document.getElementById("stretches");
  if(dp){
    const nav = `<div class="choices hs" id="pbNav">${DOUBLES.map((s,i)=>`<button data-i="${i}" class="${i===0?"on":""}">${s.title.split(" · ")[1]}</button>`).join("")}</div>`;
    dp.innerHTML = nav + `<div id="pbView">${sceneCard(DOUBLES[0])}</div>
      <div class="btns" style="margin-top:8px;justify-content:space-between"><button class="b-ghost" id="pbPrev">‹ Prev</button><span class="small muted" id="pbPos">1 / ${DOUBLES.length}</span><button class="b-lime" id="pbNext">Next ›</button></div>`;
    let cur=0;
    const show=(i)=>{ cur=(i+DOUBLES.length)%DOUBLES.length; document.getElementById("pbView").innerHTML=sceneCard(DOUBLES[cur]);
      document.querySelectorAll("#pbNav button").forEach(b=>b.classList.toggle("on",+b.dataset.i===cur));
      document.getElementById("pbPos").textContent=`${cur+1} / ${DOUBLES.length}`;
      const btn=document.querySelector(`#pbNav button[data-i="${cur}"]`); if(btn) btn.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"}); };
    dp.querySelectorAll("#pbNav button").forEach(b=>b.onclick=()=>show(+b.dataset.i));
    document.getElementById("pbPrev").onclick=()=>show(cur-1);
    document.getElementById("pbNext").onclick=()=>show(cur+1);
  }
  if(wu) wu.innerHTML = `<div class="figs">${WARMUP.map(w=>`<div class="figc">${w.svg}<b>${w.name}</b><span class="chip">${w.reps}</span><span class="small muted">${w.tip}</span></div>`).join("")}</div>`;
  if(st) st.innerHTML = `<div class="figs">${STRETCH.map(s=>`<div class="figc"><div style="position:relative">${figure({lean:s.lean,legA:s.legA,legB:s.legB,armA:s.armA,armB:s.armB,body:s.body||[[0,0],[0,-1.5],[0,0]],dur:4})}<div class="ringwrap">${holdRing(30)}</div></div><b>${s.name}</b><span class="chip">Hold 30 s each side</span><span class="small muted">${s.tip}</span></div>`).join("")}</div>`;
  if(dr) dr.innerHTML = DRILLS.map(d=>sceneCard(d,true)).join("");

  // Pause animations that are off-screen (saves battery)
  if("IntersectionObserver" in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{ const s=e.target; try{ e.isIntersecting? s.unpauseAnimations(): s.pauseAnimations(); }catch(_){} }),{rootMargin:"100px"});
    const watch=()=>document.querySelectorAll("svg.anim,svg.fig").forEach(s=>{ if(!s.__w){ s.__w=1; io.observe(s);} });
    watch(); new MutationObserver(watch).observe(document.body,{childList:true,subtree:true});
  }
}
if((window.PB_STYLE||"video")==="simple"){ if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount(); }
})();
