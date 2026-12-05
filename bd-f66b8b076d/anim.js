/* Windsong Pickleball — animated people: doubles playbook (TV-camera court view),
   warm-ups, stretches and drills. Hand-built 2D skeletal animation on <canvas>. */
(function(){
"use strict";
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
   zones:[[220,20,64,180,"LAND HERE"]],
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
   callouts:[[0.3,0.62,1,"MINE!"]],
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
   lines:[[150,155,290,65]],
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
   zones:[[282,145,34,28,"FEET","#ff6b6b"]],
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
   callouts:[[0.25,0.6,1,"SWITCH!"]],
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
   zones:[[80,20,76,180,"NO-MAN'S LAND","#ff6b6b"]],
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
   zones:[[220,20,64,180,"TARGET"]],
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
   zones:[[355,25,60,80,"TARGET"]],
   caps:[[0,1,"Deep = returner pinned at the baseline"]] }
];


/* ===================== MATH ===================== */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
function sampleKf(kf,t,cols,smooth){
  if(t<=kf[0][0]) return kf[0].slice(1,1+cols);
  for(let i=0;i<kf.length-1;i++){
    const a=kf[i],b=kf[i+1];
    if(t<=b[0]){ let u=(t-a[0])/Math.max(1e-6,b[0]-a[0]); if(smooth) u=ease(u);
      const o=[]; for(let c=1;c<=cols;c++) o.push(lerp(a[c],b[c],u)); return o; }
  }
  return kf[kf.length-1].slice(1,1+cols);
}
function ik(ax,ay,bx,by,l1,l2,bend){
  let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1e-6;
  const dm=Math.min(d,l1+l2-0.01); if(d>dm){ bx=ax+dx/d*dm; by=ay+dy/d*dm; dx=bx-ax; dy=by-ay; d=dm; }
  const a=(l1*l1-l2*l2+d*d)/(2*d), h=Math.sqrt(Math.max(0,l1*l1-a*a));
  const mx=ax+a*dx/d, my=ay+a*dy/d;
  return [mx+bend*h*(-dy/d), my+bend*h*(dx/d), bx, by];
}
function lerpPose(a,b,u){
  const o={};
  for(const k in a){ const va=a[k], vb=b[k]===undefined?va:b[k];
    o[k]=Array.isArray(va)? va.map((x,i)=>lerp(x,vb[i],u)) : (typeof va==="number"? lerp(va,vb,u) : va); }
  for(const k in b) if(!(k in o)) o[k]=b[k];
  return o;
}
function poseAt(frames,t){ // frames: [[t,pose],...] t in 0..1, eased
  if(t<=frames[0][0]) return frames[0][1];
  for(let i=0;i<frames.length-1;i++){ const a=frames[i],b=frames[i+1];
    if(t<=b[0]) return lerpPose(a[1],b[1],ease((t-a[0])/Math.max(1e-6,b[0]-a[0]))); }
  return frames[frames.length-1][1];
}

/* ===================== LOOKS ===================== */
const SKIN=["#f1c7a5","#c98e63","#8d5a3b","#e0ac82","#b87652","#6e4429"];
const HAIR=["#2b1d14","#141414","#5a3a22","#1e1e1e","#3b2a1d","#0d0d0d"];
const TEAM={A:{shirt:"#1f8a4c",shirt2:"#176b3a",shorts:"#22313a",accent:"#d4f25c"},B:{shirt:"#2f6fd6",shirt2:"#2456a6",shorts:"#2a2a35",accent:"#ffcf3f"}};

function rr(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
function seg(ctx,x1,y1,x2,y2,w,col){ ctx.strokeStyle=col; ctx.lineWidth=w; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke(); }
function racket(ctx,ex,ey,hx,hy,s,col){
  const a=Math.atan2(hy-ey,hx-ex);
  ctx.save(); ctx.translate(hx,hy); ctx.rotate(a);
  ctx.fillStyle="#2b2b2b"; ctx.fillRect(-2*s,-1.3*s,9*s,2.6*s);
  ctx.strokeStyle="#555"; ctx.lineWidth=1*s; ctx.beginPath(); ctx.moveTo(7*s,0); ctx.lineTo(17*s,0); ctx.stroke();
  ctx.strokeStyle=col; ctx.lineWidth=1.6*s; ctx.beginPath(); ctx.ellipse(25*s,0,8.5*s,6.5*s,0,0,Math.PI*2); ctx.stroke();
  ctx.strokeStyle="rgba(60,60,60,.45)"; ctx.lineWidth=.4*s;
  for(let i=-6;i<=6;i+=2){ ctx.beginPath(); ctx.moveTo(17.5*s,i*s); ctx.lineTo(32.5*s,i*s); ctx.stroke(); }
  for(let i=19;i<=31;i+=2){ ctx.beginPath(); ctx.moveTo(i*s,-6*s); ctx.lineTo(i*s,6*s); ctx.stroke(); }
  ctx.restore();
}
function paddle(ctx,ex,ey,hx,hy,s,col,back,faceOnly){
  if(window.PB_RACKET) return racket(ctx,ex,ey,hx,hy,s*0.9,col);
  const a=Math.atan2(hy-ey,hx-ex);
  ctx.save(); ctx.translate(hx,hy); ctx.rotate(a);
  if(!faceOnly){ ctx.fillStyle="#2b2b2b"; rr(ctx,-1.5*s,-1.4*s,6*s,2.8*s,1.2*s); ctx.fill(); }
  ctx.fillStyle=col; ctx.strokeStyle="rgba(0,0,0,.45)"; ctx.lineWidth=1*s;
  ctx.beginPath(); ctx.ellipse(10*s,0,6.2*s,4.8*s,0,0,Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.fillStyle="rgba(255,255,255,.25)"; ctx.beginPath(); ctx.ellipse(9*s,-1.4*s,3.5*s,1.6*s,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
}
/* ---------- FRONT/BACK VIEW PERSON (court scenes) ----------
 pose (units, feet on y=0, up is negative):
 {crouch, shift, bob, lf:[x,lift], rf:[x,lift], lh:[x,y], rh:[x,y]}  (rh = paddle hand, in screen coords) */
function limbO(ctx,x1,y1,x2,y2,w,col){ seg(ctx,x1,y1,x2,y2,w+1.6,"rgba(40,25,15,.35)"); seg(ctx,x1,y1,x2,y2,w,col); }
function drawFront(ctx,X,Y,s,pose,look,back,label){
  const T=TEAM[look.team], skin=look.skin, skinD=shade(skin);
  ctx.save(); ctx.translate(X,Y); ctx.scale(s,s);
  ctx.fillStyle="rgba(0,0,0,.22)"; ctx.beginPath(); ctx.ellipse(0,0,16,4.2,0,0,Math.PI*2); ctx.fill();
  const c=pose.crouch||0, sh=pose.shift||0, bob=pose.bob||0;
  const hipY=-38+c*6+bob, shY=hipY-25, hx=sh*0.5;
  const hipL=[hx-5.5,hipY], hipR=[hx+5.5,hipY];
  const fL=[pose.lf[0],-pose.lf[1]], fR=[pose.rf[0],-pose.rf[1]];
  const kL=ik(hipL[0],hipL[1],fL[0],fL[1],19.5,19.5,1), kR=ik(hipR[0],hipR[1],fR[0],fR[1],19.5,19.5,-1);
  // ---- legs ----
  for(const [h,k] of [[hipL,kL],[hipR,kR]]){
    limbO(ctx,h[0],h[1],k[0],k[1],8,skin); limbO(ctx,k[0],k[1],k[2],k[3]-2,6.6,skin);
    seg(ctx,k[0]+1.2,k[1]+2,k[2]+1,k[3]-4,2,skinD); // calf shading
    ctx.fillStyle="#fff"; rr(ctx,k[2]-3.3,k[3]-7,6.6,4.5,1.6); ctx.fill();          // sock
    ctx.fillStyle="#f7f7f7"; ctx.strokeStyle="#7d8a86"; ctx.lineWidth=.9; rr(ctx,k[2]-5,k[3]-3.6,10,5.4,2.6); ctx.fill(); ctx.stroke(); // shoe
    ctx.fillStyle=T.accent; ctx.fillRect(k[2]-5,k[3]+0.4,10,1.2);                    // sole stripe
  }
  // ---- shorts ----
  ctx.fillStyle=T.shorts; ctx.beginPath(); ctx.moveTo(hx-11.5,hipY-5); ctx.lineTo(hx+11.5,hipY-5);
  ctx.lineTo((hipR[0]+kR[0])/2+5.5,(hipR[1]+kR[1])/2+1); ctx.lineTo((hipR[0]+kR[0])/2-3,(hipR[1]+kR[1])/2+2); ctx.lineTo(hx,hipY+4);
  ctx.lineTo((hipL[0]+kL[0])/2+3,(hipL[1]+kL[1])/2+2); ctx.lineTo((hipL[0]+kL[0])/2-5.5,(hipL[1]+kL[1])/2+1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,.18)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(hx,hipY-4); ctx.lineTo(hx,hipY+3); ctx.stroke();
  // ---- arms ----
  const sL=[sh-10.5,shY+2.5], sR=[sh+10.5,shY+2.5];
  // arms reaching toward/away from the camera are foreshortened (no depth in 2D)
  const fk=(S,Hd)=>clamp(Math.hypot(Hd[0]-S[0],Hd[1]-S[1])*1.25/26,0.5,1);
  const kl=fk(sL,pose.lh), kr=fk(sR,pose.rh);
  const eL=ik(sL[0],sL[1],pose.lh[0],pose.lh[1],13.5*kl,12.5*kl,1), eR=ik(sR[0],sR[1],pose.rh[0],pose.rh[1],13.5*kr,12.5*kr,-1);
  const pR=look.paddleRight;
  // From behind (team A), anything held in front of the chest is hidden by the body:
  // draw forearm/hand/paddle BEFORE the torso when inside the torso outline, upper arms after.
  const inBox=(x,y)=> Math.abs(x-sh)<12 && y>shY-1 && y<hipY+3;
  const arms=[[sL,eL,!pR],[sR,eR,pR]];
  const padHead=(E)=>{ const d=Math.hypot(E[2]-E[0],E[3]-E[1])||1; return [E[2]+(E[2]-E[0])/d*10,E[3]+(E[3]-E[1])/d*10]; };
  function fore(E,isP){ limbO(ctx,E[0],E[1],E[2],E[3],5,skin); ctx.fillStyle=skin; ctx.beginPath(); ctx.arc(E[2],E[3],2.9,0,7); ctx.fill(); }
  function upper(S,E){ limbO(ctx,S[0],S[1],E[0],E[1],6,skin);
    const ang=Math.atan2(E[1]-S[1],E[0]-S[0]); ctx.save(); ctx.translate(S[0],S[1]); ctx.rotate(ang); ctx.fillStyle=T.shirt; rr(ctx,-3,-4.4,9,8.8,3.5); ctx.fill(); ctx.restore(); }
  if(back){ for(const [S,E,isP] of arms){ if(isP){ const ph=padHead(E); if(inBox(ph[0],ph[1])) paddle(ctx,E[0],E[1],E[2],E[3],1,look.paddle); }
      if(inBox(E[2],E[3])) fore(E,isP); } }
  // ---- torso ----
  const tg=ctx.createLinearGradient(sh-12,0,sh+12,0); tg.addColorStop(0,T.shirt2); tg.addColorStop(.45,T.shirt); tg.addColorStop(1,T.shirt2);
  ctx.fillStyle=tg; ctx.beginPath(); ctx.moveTo(sL[0]-1.5,shY+1); ctx.quadraticCurveTo(sh,shY-3.5,sR[0]+1.5,shY+1);
  ctx.quadraticCurveTo(sR[0]+2,shY+12,hx+10.5,hipY-3); ctx.lineTo(hx-10.5,hipY-3); ctx.quadraticCurveTo(sL[0]-2,shY+12,sL[0]-1.5,shY+1); ctx.closePath(); ctx.fill();
  ctx.fillStyle=T.accent; ctx.fillRect(hx-10.5,hipY-6,21,2.2);
  if(back){ ctx.fillStyle="rgba(255,255,255,.92)"; ctx.font="800 9px system-ui"; ctx.textAlign="center"; ctx.fillText(label||"",sh*0.7+hx*0.3,shY+14);
    ctx.strokeStyle="rgba(0,0,0,.15)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(sh,shY+2); ctx.lineTo(sh*0.6+hx*0.4,hipY-7); ctx.stroke(); }
  else { ctx.fillStyle=T.shirt2; ctx.beginPath(); ctx.moveTo(sh-4.5,shY-1); ctx.lineTo(sh,shY+4.5); ctx.lineTo(sh+4.5,shY-1); ctx.closePath(); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.85)"; ctx.font="800 6px system-ui"; ctx.textAlign="center"; ctx.fillText(label||"",sh+5,shY+10); }
  if(back){ for(const [S,E,isP] of arms){ upper(S,E); if(!inBox(E[2],E[3])) fore(E,isP);
      if(isP){ const ph=padHead(E); if(!inBox(ph[0],ph[1])) paddle(ctx,E[0],E[1],E[2],E[3],1,look.paddle); } } }
  else { for(const [S,E,isP] of arms){ upper(S,E); fore(E,isP); if(isP) paddle(ctx,E[0],E[1],E[2],E[3],1,look.paddle); } }
  // ---- neck + head ----
  limbO(ctx,sh,shY-1,sh,shY-5,4.6,skin);
  const hy=shY-12.5;
  ctx.fillStyle=skin; ctx.beginPath(); ctx.ellipse(sh-7.4,hy+1,1.6,2.4,0,0,7); ctx.ellipse(sh+7.4,hy+1,1.6,2.4,0,0,7); ctx.fill(); // ears
  ctx.fillStyle=skin; ctx.beginPath(); ctx.ellipse(sh,hy,7.3,8.3,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle=look.hair;
  if(back){ ctx.beginPath(); ctx.ellipse(sh,hy-0.8,7.6,8.1,0,Math.PI*0.97,Math.PI*2.03); ctx.lineTo(sh+7,hy+4); ctx.quadraticCurveTo(sh,hy+7.5,sh-7,hy+4); ctx.closePath(); ctx.fill(); }
  else { ctx.beginPath(); ctx.ellipse(sh,hy-2.2,7.7,7,0,Math.PI*1.0,Math.PI*2.0); ctx.fill();
    ctx.fillStyle="#1d1d1d"; ctx.beginPath(); ctx.arc(sh-2.7,hy+0.6,0.95,0,7); ctx.arc(sh+2.7,hy+0.6,0.95,0,7); ctx.fill();
    ctx.strokeStyle=skinD; ctx.lineWidth=.9; ctx.beginPath(); ctx.moveTo(sh,hy+1); ctx.lineTo(sh-.6,hy+3.4); ctx.stroke();
    ctx.strokeStyle="#7a3b2a"; ctx.lineWidth=.9; ctx.beginPath(); ctx.arc(sh,hy+3.6,2,0.25,Math.PI-0.25); ctx.stroke(); }
  if(look.visor){ ctx.fillStyle=T.accent; rr(ctx,sh-7.8,hy-6,15.6,2.8,1.2); ctx.fill(); if(!back){ ctx.fillStyle=shade(T.accent); ctx.beginPath(); ctx.ellipse(sh,hy-3.3,6,1.6,0,0,Math.PI); ctx.fill(); } }
  ctx.restore();
}

/* ---------- SIDE VIEW PERSON (exercises) ----------
 pose: {hip:[x,y], lean(deg, + = forward), lf,rf:[x,y] (ankle), lh,rh:[x,y], toeL,toeR (deg tilt), kb:{l,r} knee bend dir, eb:{l,r}} */
function drawSide(ctx,pose,look,props){
  const T=TEAM[look.team||"A"], H=pose.hip, L=(pose.lean||0)*Math.PI/180;
  const S=[H[0]+Math.sin(L)*30,H[1]-Math.cos(L)*30], HD=[H[0]+Math.sin(L)*43,H[1]-Math.cos(L)*43];
  ctx.fillStyle="rgba(0,0,0,.15)"; ctx.beginPath(); ctx.ellipse(H[0],0,22,4,0,0,7); ctx.fill();
  const kb=pose.kb||{l:-1,r:-1}, eb=pose.eb||{l:1,r:1};
  const legs=[["l",pose.lf,"#c99a7a"],["r",pose.rf,look.skin]];
  const arms=[["l",pose.lh],["r",pose.rh]];
  function leg(side,F,col,dark){
    const K=ik(H[0],H[1],F[0],F[1],25,24,kb[side]);
    seg(ctx,H[0],H[1],K[0],K[1],9,dark?shade(T.shorts):T.shorts);
    seg(ctx,(H[0]+K[0])/2,(H[1]+K[1])/2,K[0],K[1],8,dark?shade(look.skin):look.skin);
    seg(ctx,K[0],K[1],K[2],K[3],7,dark?shade(look.skin):look.skin);
    const tilt=((side==="l"?pose.toeL:pose.toeR)||0)*Math.PI/180;
    ctx.save(); ctx.translate(K[2],K[3]); ctx.rotate(-tilt); ctx.fillStyle=dark?"#cfcfcf":"#f6f6f6"; ctx.strokeStyle="#8a9"; ctx.lineWidth=1;
    rr(ctx,-4,-3,15,6,3); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  function arm(side,Hd,dark){
    const E=ik(S[0],S[1],Hd[0],Hd[1],17,16,eb[side]);
    seg(ctx,S[0],S[1],E[0],E[1],7,dark?shade(T.shirt):T.shirt);
    seg(ctx,(S[0]+E[0])/2,(S[1]+E[1])/2,E[0],E[1],5.5,dark?shade(look.skin):look.skin);
    seg(ctx,E[0],E[1],E[2],E[3],5,dark?shade(look.skin):look.skin);
    ctx.fillStyle=dark?shade(look.skin):look.skin; ctx.beginPath(); ctx.arc(E[2],E[3],3,0,7); ctx.fill();
  }
  if(props) props(ctx,"back");
  arm("l",pose.lh,true); leg("l",pose.lf,null,true);
  // torso
  ctx.save(); ctx.translate(H[0],H[1]); ctx.rotate(L);
  ctx.fillStyle=T.shorts; rr(ctx,-8,-6,16,12,5); ctx.fill();
  ctx.fillStyle=T.shirt; rr(ctx,-8.5,-33,17,30,7); ctx.fill();
  ctx.fillStyle=T.accent; ctx.fillRect(-8.5,-6,17,2.5);
  ctx.restore();
  leg("r",pose.rf,null,false);
  // head
  seg(ctx,S[0],S[1],HD[0]-Math.sin(L)*6,HD[1]+Math.cos(L)*6,5,look.skin);
  ctx.fillStyle=look.skin; ctx.beginPath(); ctx.arc(HD[0],HD[1],8.5,0,7); ctx.fill();
  ctx.fillStyle=look.hair; ctx.beginPath(); ctx.arc(HD[0]-1.2,HD[1]-1.5,8.6,Math.PI*0.95,Math.PI*2.05); ctx.fill();
  ctx.beginPath(); ctx.arc(HD[0]-5,HD[1]+0.5,4.5,Math.PI*0.5,Math.PI*1.5); ctx.fill();
  ctx.fillStyle="#222"; ctx.beginPath(); ctx.arc(HD[0]+4.6,HD[1]+0.2,1,0,7); ctx.fill();
  ctx.fillStyle=T.accent; ctx.save(); ctx.translate(HD[0],HD[1]); ctx.rotate(L); ctx.fillRect(-7,-6.5,16,2.6); ctx.restore();
  arm("r",pose.rh,false);
  if(props) props(ctx,"front");
}
function shade(hex){ const n=parseInt(hex.slice(1),16); const f=.78; return `rgb(${(n>>16&255)*f|0},${(n>>8&255)*f|0},${(n&255)*f|0})`; }

/* ===================== COURT (TV CAMERA) ===================== */
const CW=360, CH=300;
function proj(X,Y){ const z=(X+200)/220; return [180+(Y-110)*1.68/z, 11+279/z, 1/z]; }
function drawCourt(ctx,sc){
  // sky / backdrop
  const g=ctx.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#16324a"); g.addColorStop(.35,"#1f4a5e"); g.addColorStop(1,"#15362c");
  ctx.fillStyle=g; ctx.fillRect(0,0,CW,CH);
  // lights
  ctx.fillStyle="rgba(255,240,200,.08)"; for(const x of [40,320]){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x-60,CH); ctx.lineTo(x+60,CH); ctx.fill(); }
  const quad=(x1,y1,x2,y2,col)=>{ const a=proj(x1,y1),b=proj(x1,y2),c=proj(x2,y2),d=proj(x2,y1); ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.lineTo(c[0],c[1]); ctx.lineTo(d[0],d[1]); ctx.closePath(); ctx.fill(); };
  quad(-10,-20,450,240,"#2b6f4a"); // apron
  quad(20,20,420,200,"#3a8fd0");   // court surface (blue)
  quad(156,20,284,200,"#5aa7e0");  // kitchen tint
  for(const z of (sc.zones||[])){ quad(z[0],z[1],z[0]+z[2],z[1]+z[3], z[5]==="#ff6b6b"?"rgba(255,107,107,.35)":"rgba(255,207,63,.38)");
    const p=proj(z[0]+z[2]/2,z[1]+z[3]/2); ctx.fillStyle="rgba(10,30,20,.75)"; ctx.font=`800 ${Math.round(11*p[2]+3)}px system-ui`; ctx.textAlign="center"; ctx.fillText(z[4],p[0],p[1]+4); }
  const line=(x1,y1,x2,y2,w=2)=>{ const a=proj(x1,y1),b=proj(x2,y2); ctx.strokeStyle="#fff"; ctx.lineWidth=w*((a[2]+b[2])/2)+.6; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.stroke(); };
  line(20,20,420,20); line(20,200,420,200); line(20,20,20,200); line(420,20,420,200);
  line(156,20,156,200); line(284,20,284,200); line(20,110,156,110); line(284,110,420,110);
  for(const l of (sc.lines||[])){ const a=proj(l[0],l[1]),b=proj(l[2],l[3]); ctx.setLineDash([4,5]); ctx.strokeStyle="rgba(255,255,255,.75)"; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.stroke(); ctx.setLineDash([]); }
}
function drawNet(ctx){
  const a=proj(220,10),b=proj(220,210), h=30;
  const ha=h*a[2], hb=h*b[2];
  ctx.fillStyle="rgba(20,20,20,.45)"; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.lineTo(b[0],b[1]-hb); ctx.lineTo(a[0],a[1]-ha); ctx.closePath(); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,.25)"; ctx.lineWidth=.6;
  for(let i=1;i<14;i++){ const u=i/14; ctx.beginPath(); ctx.moveTo(lerp(a[0],b[0],u),lerp(a[1],b[1],u)); ctx.lineTo(lerp(a[0],b[0],u),lerp(a[1]-ha,b[1]-hb,u)); ctx.stroke(); }
  ctx.strokeStyle="#fff"; ctx.lineWidth=2.4; ctx.beginPath(); ctx.moveTo(a[0],a[1]-ha); ctx.lineTo(b[0],b[1]-hb); ctx.stroke();
  ctx.fillStyle="#ddd"; ctx.fillRect(a[0]-1.5,a[1]-ha-2,3,ha+2); ctx.fillRect(b[0]-1.5,b[1]-hb-2,3,hb+2);
}

/* Build a scene "simulation" from playbook data */
function buildSim(sc){
  const dur=sc.dur, looks=[];
  sc.players.forEach((p,i)=>looks.push({team:p.team,skin:SKIN[(i*2+(p.team==="B"?1:0))%SKIN.length],hair:HAIR[(i+3)%HAIR.length],
    paddle:["#ff7a59","#ffcf3f","#9b59b6","#e84393"][i%4],paddleRight:i%3!==2,visor:i%2===0}));
  // contacts: ball keyframes near a player
  const contacts=[];
  if(sc.ball){ for(let i=0;i<sc.ball.length-1;i++){ const [t,x,y,h]=sc.ball[i]; if(h>1.8) continue;
    let best=-1,bd=34; sc.players.forEach((p,j)=>{ const q=sampleKf(p.kf,t,2,true); const d=Math.hypot(q[0]-x,q[1]-y); if(d<bd){bd=d;best=j;} });
    if(best>=0&&(contacts.length===0||!(contacts[contacts.length-1].p===best&&Math.abs(contacts[contacts.length-1].t-t)<0.05))) contacts.push({t,p:best,h,y}); } }
  // split steps: when an opponent contacts, others on the other team hop
  return {sc,dur,looks,contacts};
}
function playerPose(sim,i,t){
  const p=sim.sc.players[i], dur=sim.dur, look=sim.looks[i];
  const q=sampleKf(p.kf,t,2,true), q2=sampleKf(p.kf,Math.min(1,t+0.01),2,true);
  const vx=(q2[0]-q[0])/(0.01*dur), vy=(q2[1]-q[1])/(0.01*dur), sp=Math.hypot(vx,vy);
  const back=p.team==="A";
  const sg=(look.paddleRight?1:-1)*(back?1:-1); // screen side of the paddle hand
  const ts=t*dur;
  const run=clamp((sp-10)/25,0,1), ph=ts*Math.PI*2*2.6;
  const lateral=(vy)*(back?1:-1)/60; // screen-x drift lean
  let pose={crouch:0.32-run*0.2, shift:clamp(lateral*4,-4,4), bob:-Math.abs(Math.sin(ph))*2.5*run,
    lf:[-6+Math.sin(ph)*2*run, Math.max(0,Math.sin(ph))*9*run], rf:[6-Math.sin(ph)*2*run, Math.max(0,-Math.sin(ph))*9*run],
    lh:[-sg*9+(-sg)*Math.sin(ph)*2*run,-48+Math.sin(ph)*4*run], rh:[sg*13,-51-Math.sin(ph)*3*run]};
  // idle breathing / ready bounce
  pose.bob+=Math.sin(ts*Math.PI*2*1.1)*0.6*(1-run);
  // swing
  const W1=0.32,W2=0.34;
  for(const c of sim.contacts){ if(c.p!==i) continue;
    const dt=ts-c.t*dur; if(dt<-W1||dt>W2) continue;
    const u=dt<0? dt/W1 : dt/W2; // -1..1
    const ballSide=((c.y-q[1])*(back?1:-1))*sg>=-4; // forehand if ball on paddle side
    let B,C,F;
    if(c.h>0.85){ B=[sg*8,-84]; C=[sg*7,-90]; F=[-sg*6,-44]; }
    else if(ballSide){ B=[sg*24,-38]; C=[sg*15,-46-c.h*12]; F=[-sg*4,-60]; }
    else { B=[-sg*20,-42]; C=[-sg*12,-47-c.h*10]; F=[sg*16,-58]; }
    const soft=c.h<0.35?0.55:1; // dinks: shorter swing
    const lerp2=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
    const ready=pose.rh; B=lerp2(ready,B,soft); F=lerp2(ready,F,soft);
    const hand = u<0 ? lerp2(C,B,ease(-u)) : lerp2(C,F,ease(u));
    const env=1-Math.max(0,Math.abs(u)-0.75)/0.25; // blend in/out at edges
    pose.rh=lerp2(pose.rh,hand,clamp(env,0,1));
    pose.crouch=Math.max(pose.crouch,0.7*(1-Math.abs(u)));
    pose.shift+=(ballSide?sg:-sg)*2*(1-Math.abs(u));
    if(c.h>0.85){ pose.lh=lerp2(pose.lh,[-sg*6,-80],clamp(1-Math.abs(u),0,1)); }
  }
  // swap hands if paddle is in left hand (pose.rh = paddle hand by convention)
  if(!look.paddleRight){ const tmp=pose.lh; pose.lh=pose.rh; pose.rh=tmp; }
  // mirror for front view? hands given in screen coords already; nothing to do
  return {x:q[0],y:q[1],pose,back};
}
function drawScene(ctx,sim,t){
  const sc=sim.sc;
  drawCourt(ctx,sc);
  const items=[];
  sc.players.forEach((p,i)=>{ const st=playerPose(sim,i,t); const pr=proj(st.x,st.y); items.push({z:pr[1],draw:()=>drawFront(ctx,pr[0],pr[1],pr[2]*1.15,st.pose,sim.looks[i],st.back,p.label)}); });
  let ballInfo=null;
  if(sc.ball){ const b=sampleKf(sc.ball,t,3,false); const hb=sampleKf(sc.ball,t,3,true)[2]; const h=(b[2]+hb)/2;
    const pr=proj(b[0],b[1]); ballInfo={pr,h}; }
  // far → near; net sits at its depth
  const netY=proj(220,110)[1];
  items.push({z:netY+0.01,draw:()=>drawNet(ctx)});
  if(ballInfo){ const {pr,h}=ballInfo; const by=pr[1]-h*70*pr[2];
    items.push({z:pr[1]+0.02,draw:()=>{ ctx.fillStyle="rgba(0,0,0,.3)"; ctx.beginPath(); ctx.ellipse(pr[0],pr[1],5*pr[2]+1,2*pr[2]+.6,0,0,7); ctx.fill();
      const r=4.2*pr[2]+1.6; const g=ctx.createRadialGradient(pr[0]-r/3,by-r/3,r/5,pr[0],by,r); g.addColorStop(0,"#f8ff9c"); g.addColorStop(1,"#c8e03a");
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(pr[0],by,r,0,7); ctx.fill(); ctx.strokeStyle="rgba(90,110,20,.6)"; ctx.lineWidth=.8; ctx.stroke(); }}); }
  items.sort((a,b)=>a.z-b.z).forEach(it=>it.draw());
  // callouts
  for(const c of (sc.callouts||[])){ if(t<c[0]||t>c[1]) continue; const st=playerPose(sim,c[2],t); const pr=proj(st.x,st.y);
    const y=pr[1]-95*pr[2]-8; ctx.font="900 13px system-ui"; const w=ctx.measureText(c[3]).width+16;
    ctx.fillStyle="#ffcf3f"; rr(ctx,pr[0]-w/2,y-16,w,20,10); ctx.fill(); ctx.fillStyle="#15231b"; ctx.textAlign="center"; ctx.fillText(c[3],pr[0],y-1.5); }
}

/* ===================== EXERCISES (side view) ===================== */
const STAND={hip:[0,-49],lean:0,lf:[-3,-3],rf:[3,-3],lh:[-2,-24],rh:[4,-24]};
const P=(o)=>Object.assign({},STAND,o);
const fence=(ctx,layer)=>{ if(layer!=="back") return; ctx.strokeStyle="#9aa79f"; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(46,0); ctx.lineTo(46,-95); ctx.stroke();
  ctx.strokeStyle="rgba(154,167,159,.45)"; ctx.lineWidth=1; for(let y=-90;y<0;y+=9){ ctx.beginPath(); ctx.moveTo(40,y); ctx.lineTo(52,y+6); ctx.stroke(); } };
const PAD=(ctx,layer)=>{};
const EX_PRE=[
 {name:"Leg swings (front–back)",reps:"10 each leg",tip:"Hold the fence, swing from the hip, stay tall. Loosens hips & hamstrings.",dur:2,props:fence,
  frames:[[0,P({lh:[40,-62],rh:[40,-60],rf:[30,-22],kb:{l:-1,r:-1}})],[.5,P({lh:[40,-62],rh:[40,-60],rf:[-30,-20],lean:6})],[1,P({lh:[40,-62],rh:[40,-60],rf:[30,-22]})]]},
 {name:"Walking lunges",reps:"8 each side",tip:"Long step, back knee drops toward the floor, chest tall, front knee over the ankle.",dur:3.2,
  frames:[[0,P({})],[.25,P({hip:[2,-30],lf:[-28,-3],rf:[24,-3],toeL:25,lh:[-2,-10],rh:[6,-10]})],[.5,P({})],[.75,P({hip:[2,-30],rf:[-28,-3],lf:[24,-3],toeR:25,lh:[6,-10],rh:[-2,-10]})],[1,P({})]]},
 {name:"High knees",reps:"20 seconds",tip:"Quick feet, light on the toes, drive the arms. Wakes the heart up.",dur:0.9,
  frames:[[0,P({hip:[0,-51],rf:[14,-38],lf:[-2,-3],rh:[-12,-38],lh:[14,-48],lean:-4})],[.5,P({hip:[0,-51],lf:[14,-38],rf:[-2,-3],lh:[-12,-38],rh:[14,-48],lean:-4})],[1,P({hip:[0,-51],rf:[14,-38],lf:[-2,-3],rh:[-12,-38],lh:[14,-48],lean:-4})]]},
 {name:"Butt kicks",reps:"20 seconds",tip:"Heels up toward the glutes, quick turnover. Warms the hamstrings.",dur:0.9,
  frames:[[0,P({rf:[-16,-38],kb:{l:-1,r:-1},rh:[14,-40],lh:[-10,-36]})],[.5,P({lf:[-16,-38],rh:[-10,-36],lh:[14,-40]})],[1,P({rf:[-16,-38],rh:[14,-40],lh:[-10,-36]})]]},
 {name:"Calf raises",reps:"15",tip:"Rise onto the toes, 1-second pause, lower slowly. Ready for quick starts.",dur:1.8,
  frames:[[0,P({})],[.45,P({hip:[0,-55],lf:[-3,-9],rf:[3,-9],toeL:35,toeR:35})],[.6,P({hip:[0,-55],lf:[-3,-9],rf:[3,-9],toeL:35,toeR:35})],[1,P({})]]},
 {name:"Ready-position split step",reps:"10",tip:"Racket up, small hop as the opponent hits, land wide and low. The #1 footwork habit.",dur:1.4,
  frames:[[0,P({hip:[0,-42],lf:[-10,-3],rf:[12,-3],lean:12,lh:[16,-46],rh:[20,-44]})],[.35,P({hip:[0,-55],lf:[-6,-10],rf:[8,-10],lean:8,lh:[16,-54],rh:[20,-52]})],[.55,P({hip:[0,-38],lf:[-13,-3],rf:[15,-3],lean:14,lh:[17,-44],rh:[21,-42]})],[1,P({hip:[0,-42],lf:[-10,-3],rf:[12,-3],lean:12,lh:[16,-46],rh:[20,-44]})]]},
 {name:"Arm circles",reps:"10 forward + 10 back",tip:"Big slow circles, then small fast ones. Shoulders ready to swing.",dur:2,
  frames:Array.from({length:9},(_,i)=>{ const a=i/8*Math.PI*2; return [i/8,P({rh:[Math.sin(a)*33,-79+Math.cos(a)*33*-1+(-0)],lh:[Math.sin(a+Math.PI)*31,-79-Math.cos(a+Math.PI)*31]})]; })},
 {name:"Shadow swings",reps:"10 forehand, 10 backhand",tip:(window.PB_RACKET?"Slow overhead and underarm swings with the racket — turn the shoulders, snap the wrist late.":"Slow, relaxed practice swings with the paddle — turn the shoulders, finish high."),dur:1.6,paddle:true,
  frames:[[0,P({hip:[0,-46],lf:[-8,-3],rf:[10,-3],lean:6,rh:[-24,-36],lh:[8,-40]})],[.45,P({hip:[0,-46],lf:[-8,-3],rf:[10,-3],lean:8,rh:[26,-44],lh:[10,-42]})],[.7,P({hip:[0,-47],lf:[-8,-3],rf:[10,-3],lean:4,rh:[14,-74],lh:[6,-50]})],[1,P({hip:[0,-46],lf:[-8,-3],rf:[10,-3],lean:6,rh:[-24,-36],lh:[8,-40]})]]}
];
const breathe=(base,d)=>[[0,base],[.5,Object.assign({},base,{hip:[base.hip[0]+d[0],base.hip[1]+d[1]]})],[1,base]];
const EX_POST=[
 {name:"Calf stretch",tip:"Hands on the fence, back leg straight, heel pressed down. Switch legs.",dur:4,props:fence,hold:true,
  frames:breathe(P({hip:[2,-45],lean:22,lf:[-30,-3],rf:[14,-3],lh:[44,-72],rh:[44,-70],kb:{l:-1,r:-1}}),[1.5,0.5])},
 {name:"Hamstring hinge",tip:"Front heel down, toes up, soft back knee, hinge forward with a flat back.",dur:4,hold:true,
  frames:breathe(P({hip:[-6,-44],lean:48,rf:[26,-3],lf:[-14,-3],toeR:-25,rh:[18,-28],lh:[16,-26]}),[0,1.5])},
 {name:"Standing quad pull",tip:"Hold the ankle behind you, knees together, hips tucked. Fence for balance.",dur:4,props:fence,hold:true,
  frames:breathe(P({hip:[0,-50],lf:[0,-3],rf:[-16,-42],kb:{l:-1,r:-1},rh:[-16,-44],lh:[44,-66]}),[0,-0.8])},
 {name:"Kneeling hip-flexor",tip:"Back knee down, tuck the hips, gently push forward. Great after lots of lunging.",dur:4,hold:true,
  frames:breathe(P({hip:[0,-26],lean:-4,rf:[24,-3],lf:[-32,-4],toeL:-10,kb:{l:-1,r:-1},lh:[22,-30],rh:[24,-28]}),[2.5,0])},
 {name:"Chest & shoulder opener",tip:"Clasp hands behind your back, straighten the arms and gently lift. Opens up the chest after lots of forward swings.",dur:4,hold:true,
  frames:breathe(P({lean:-6,rh:[-22,-44],lh:[-21,-45],eb:{l:-1,r:-1}}),[0,-0.6])},
 {name:"Forearm & wrist",tip:"Arm straight, palm out, gently pull the fingers back. Then palm down. Racket hand loves this.",dur:4,hold:true,
  frames:breathe(P({rh:[34,-70],lh:[33,-74],eb:{l:1,r:1}}),[0,-0.5])}
];

/* ===================== PLAYERS (UI) ===================== */
const live=new Set(); let rafOn=false;
function loop(now){
  for(const v of live){ if(!v.visible) continue;
    if(v.playing){ if(v.last!=null) v.t=(v.t+(now-v.last)/1000*v.speed/v.dur)%1; }
    v.last=now; v.draw(v.t); if(v.onTick) v.onTick(v.t); }
  requestAnimationFrame(loop);
}
function startLoop(){ if(!rafOn){ rafOn=true; requestAnimationFrame(loop); } }
function makeCanvas(w,h){ const c=document.createElement("canvas"); const dpr=Math.min(2,window.devicePixelRatio||1); c.width=w*dpr; c.height=h*dpr; c.style.width="100%"; c.style.height="auto"; c.style.display="block"; c.getContext("2d").setTransform(dpr,0,0,dpr,0,0); return c; }
const io = "IntersectionObserver" in window ? new IntersectionObserver(es=>es.forEach(e=>{ const v=e.target.__v; if(v){ v.visible=e.isIntersecting; v.last=null; } }),{rootMargin:"80px"}) : null;
function register(v,el){ el.__v=v; v.visible=!io; if(io) io.observe(el); live.add(v); startLoop(); }

function courtPlayer(sc,host,withControls){
  const sim=buildSim(sc), cv=makeCanvas(CW,CH), ctx=cv.getContext("2d");
  const wrap=document.createElement("div"); wrap.className="cv";
  wrap.appendChild(cv);
  const cap=document.createElement("div"); cap.className="cap"; wrap.appendChild(cap);
  const v={dur:sc.dur,t:0,playing:true,speed:1,last:null,draw:(t)=>{ ctx.clearRect(0,0,CW,CH); drawScene(ctx,sim,t); }};
  let ctr=null;
  if(withControls){
    ctr=document.createElement("div"); ctr.className="ctl";
    ctr.innerHTML=`<button class="pp" aria-label="Play or pause">❚❚</button><input type="range" min="0" max="1000" value="0" aria-label="Scrub"><button class="sp">1×</button>`;
    const [pp,rg,sp]=ctr.children;
    pp.onclick=()=>{ v.playing=!v.playing; v.last=null; pp.textContent=v.playing?"❚❚":"▶"; };
    rg.oninput=()=>{ v.t=rg.value/1000; v.playing=false; pp.textContent="▶"; v.draw(v.t); };
    sp.onclick=()=>{ v.speed=v.speed===1?0.5:v.speed===0.5?0.25:1; sp.textContent=(v.speed===1?"1":v.speed===0.5?"½":"¼")+"×"; };
    v.onTick=(t)=>{ if(v.playing) rg.value=Math.round(t*1000); };
    wrap.appendChild(ctr);
  }
  const caps=sc.caps||[];
  const prevTick=v.onTick;
  v.onTick=(t)=>{ if(prevTick) prevTick(t); const c=caps.find(c=>t>=c[0]&&t<=c[1]); const txt=c?c[2]:""; if(cap.textContent!==txt) cap.textContent=txt; };
  cv.onclick=()=>{ v.playing=!v.playing; v.last=null; if(ctr) ctr.children[0].textContent=v.playing?"❚❚":"▶"; };
  host.appendChild(wrap); register(v,wrap); v.draw(0);
  return v;
}
function exPlayer(ex,host){
  const W=170,H=150, cv=makeCanvas(W,H), ctx=cv.getContext("2d");
  const look={skin:SKIN[(ex.name.length)%SKIN.length],hair:HAIR[ex.name.length%HAIR.length]};
  const v={dur:ex.dur,t:Math.random(),playing:true,speed:1,last:null,draw:(t)=>{
    ctx.clearRect(0,0,W,H); const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,"#eaf6ff"); g.addColorStop(1,"#f6fbf2"); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    ctx.fillStyle="#cfe3c6"; ctx.fillRect(0,H-18,W,18); ctx.fillStyle="#b6d3a9"; ctx.fillRect(0,H-18,W,2);
    ctx.save(); ctx.translate(W/2-6,H-18); ctx.scale(1.12,1.12);
    const pose=poseAt(ex.frames,t);
    drawSide(ctx,pose,look,ex.props);
    if(ex.paddle){ const S=[pose.hip[0]+Math.sin(pose.lean*Math.PI/180)*30,pose.hip[1]-Math.cos(pose.lean*Math.PI/180)*30]; const E=ik(S[0],S[1],pose.rh[0],pose.rh[1],17,16,1); paddle(ctx,E[0],E[1],E[2],E[3],1.2,"#ff7a59"); }
    ctx.restore();
    if(ex.hold){ // 30 s hold ring
      const sec=(performance.now()/1000)%30, a=sec/30;
      ctx.lineWidth=4; ctx.strokeStyle="#e2e8dc"; ctx.beginPath(); ctx.arc(W-20,20,13,0,7); ctx.stroke();
      ctx.strokeStyle="#1f8a4c"; ctx.beginPath(); ctx.arc(W-20,20,13,-Math.PI/2,-Math.PI/2+a*Math.PI*2); ctx.stroke();
      ctx.fillStyle="#15231b"; ctx.font="800 10px system-ui"; ctx.textAlign="center"; ctx.fillText(Math.ceil(30-sec)+"s",W-20,23.5);
    }
  }};
  cv.onclick=()=>{ v.playing=!v.playing; v.last=null; };
  host.appendChild(cv); register(v,cv); v.draw(v.t);
}


/* ===================== RALLY BANNER (two players dinking) ===================== */
function rallyBanner(host){
  const W=360,H=120, cv=makeCanvas(W,H), ctx=cv.getContext("2d");
  const L={skin:SKIN[0],hair:HAIR[2]}, R={skin:SKIN[2],hair:HAIR[1],team:"B"};
  const ready=P({hip:[0,-45],lf:[-9,-3],rf:[11,-3],lean:10,rh:[16,-46],lh:[12,-48]});
  const back=P({hip:[0,-44],lf:[-9,-3],rf:[11,-3],lean:12,rh:[2,-36],lh:[12,-48]});
  const hit=P({hip:[0,-45],lf:[-9,-3],rf:[11,-3],lean:12,rh:[26,-50],lh:[12,-48]});
  const follow=P({hip:[0,-47],lf:[-9,-3],rf:[11,-3],lean:8,rh:[22,-66],lh:[12,-50]});
  const swingPose=(u)=>{ // u: -1..1 around contact
    if(u<-1||u>1) return ready;
    if(u<0) return u<-0.5? lerpPose(ready,back,ease((u+1)/0.5)) : lerpPose(back,hit,ease((u+0.5)/0.5));
    return u<0.5? lerpPose(hit,follow,ease(u/0.5)) : lerpPose(follow,ready,ease((u-0.5)/0.5));
  };
  const v={dur:2.2,t:0,playing:true,speed:1,last:null,draw:(t)=>{
    ctx.clearRect(0,0,W,H);
    const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,"#bfe3ff"); g.addColorStop(1,"#e9f7ff"); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    ctx.fillStyle="#3a8fd0"; ctx.fillRect(0,H-22,W,22); ctx.fillStyle="#fff"; ctx.fillRect(0,H-22,W,2);
    ctx.fillStyle="#5aa7e0"; ctx.fillRect(W/2-60,H-20,120,20);
    // net
    ctx.fillStyle="rgba(30,30,30,.55)"; ctx.fillRect(W/2-1.5,H-50,3,30); ctx.fillStyle="#fff"; ctx.fillRect(W/2-3,H-52,6,3);
    ctx.strokeStyle="rgba(255,255,255,.35)"; for(let y=H-48;y<H-22;y+=4){ ctx.beginPath(); ctx.moveTo(W/2-1.5,y); ctx.lineTo(W/2+1.5,y); ctx.stroke(); }
    const ts=t; // 0..1 ; L hits at 0 (and 1), R hits at 0.5
    const uL=((ts+0.5)%1-0.5)/0.17, uR=(ts-0.5)/0.17;
    // left player
    ctx.save(); ctx.translate(W/2-105,H-22); ctx.scale(.85,.85); const pl=swingPose(uL); drawSide(ctx,pl,L,null);
    const Sl=[pl.hip[0]+Math.sin(pl.lean*Math.PI/180)*30,pl.hip[1]-Math.cos(pl.lean*Math.PI/180)*30], El=ik(Sl[0],Sl[1],pl.rh[0],pl.rh[1],17,16,1); paddle(ctx,El[0],El[1],El[2],El[3],1.2,"#ff7a59"); ctx.restore();
    // right player (mirrored)
    ctx.save(); ctx.translate(W/2+105,H-22); ctx.scale(-.85,.85); const pr=swingPose(uR); drawSide(ctx,pr,R,null);
    const Sr=[pr.hip[0]+Math.sin(pr.lean*Math.PI/180)*30,pr.hip[1]-Math.cos(pr.lean*Math.PI/180)*30], Er=ik(Sr[0],Sr[1],pr.rh[0],pr.rh[1],17,16,1); paddle(ctx,Er[0],Er[1],Er[2],Er[3],1.2,"#9b59b6"); ctx.restore();
    // ball: L contact point -> bounce in R kitchen -> R contact; and back
    const xL=W/2-105+26*.85+10, xR=W/2+105-26*.85-10, yC=H-22-50*.85;
    let bx,by;
    const leg=(a,b,bounceX,u)=>{ // a->bounce->b
      if(u<0.62){ const k=u/0.62; bx=lerp(a,bounceX,k); by=lerp(yC,H-24,k)-Math.sin(k*Math.PI)*34; }
      else { const k=(u-0.62)/0.38; bx=lerp(bounceX,b,k); by=lerp(H-24,yC,k)-Math.sin(k*Math.PI)*16; } };
    if(ts<0.5) leg(xL,xR,W/2+32,ts/0.5); else leg(xR,xL,W/2-32,(ts-0.5)/0.5);
    ctx.fillStyle="rgba(0,0,0,.18)"; ctx.beginPath(); ctx.ellipse(bx,H-21,4,1.5,0,0,7); ctx.fill();
    const bg=ctx.createRadialGradient(bx-1.5,by-1.5,1,bx,by,5); bg.addColorStop(0,"#f8ff9c"); bg.addColorStop(1,"#c8e03a");
    ctx.fillStyle=bg; ctx.beginPath(); ctx.arc(bx,by,4.6,0,7); ctx.fill();
  }};
  cv.onclick=()=>{ v.playing=!v.playing; v.last=null; };
  host.appendChild(cv); register(v,cv); v.draw(0);
}

/* ===================== MOUNT ===================== */
function tipsList(t){ return `<ul class="tl">${t.map(x=>`<li>${x}</li>`).join("")}</ul>`; }
function mount(){
  const style=window.PB_RACKET?"cartoon":(window.PB_STYLE||"video");
  const rb=document.getElementById("rally"); if(rb) rallyBanner(rb);
  if(style==="simple"||style==="video") return;      // playbook-simple.js / videos.js handle these
  const dp=document.getElementById("playbook"), dr=document.getElementById("drills"), wu=document.getElementById("warmup"), st=document.getElementById("stretches");
  const withReal=(fn)=>{ if(window.PBReal) fn(window.PBReal); else window.addEventListener("pbreal-ready",()=>fn(window.PBReal),{once:true}); };
  function chooser(host,list,label){
    host.innerHTML=`<div class="choices hs">${list.map((s,i)=>`<button data-i="${i}" class="${i===0?"on":""}">${label(s)}</button>`).join("")}</div>
      <div class="view"></div>
      <div class="btns" style="margin-top:8px;justify-content:space-between"><button class="b-ghost prev">‹ Prev</button><span class="small muted pos"></span><button class="b-lime next">Next ›</button></div>`;
    let cur=0, curV=null;
    const show=(i)=>{ cur=(i+list.length)%list.length; const s=list[cur], view=host.querySelector(".view");
      if(curV){ if(curV.dispose) curV.dispose(); else live.delete(curV); curV=null; }
      view.innerHTML=`<div class="pb-h" style="margin-top:8px"><b>${s.title}</b></div><div class="stage"></div><div class="small muted" style="margin:6px 2px">${s.why||""}</div>${tipsList(s.tips)}`;
      const stage=view.querySelector(".stage");
      if(style==="real"){ const my=cur; withReal(R=>R.mountReal(stage,s).then(v=>{ if(my===cur) curV=v; else if(v) v.dispose(); })); }
      else curV=courtPlayer(s,stage,true);
      host.querySelectorAll(".choices button").forEach(b=>b.classList.toggle("on",+b.dataset.i===cur));
      host.querySelector(".pos").textContent=`${cur+1} / ${list.length}`;
      const btn=host.querySelector(`.choices button[data-i="${cur}"]`); if(btn&&btn.scrollIntoView&&host.dataset.ready) btn.scrollIntoView({block:"nearest",inline:"center"}); host.dataset.ready=1; };
    host.querySelectorAll(".choices button").forEach(b=>b.onclick=()=>show(+b.dataset.i));
    host.querySelector(".prev").onclick=()=>show(cur-1); host.querySelector(".next").onclick=()=>show(cur+1);
    show(0);
  }
  if(dp) chooser(dp,DOUBLES,s=>s.title.split(" · ")[1]);
  const exGrid=(host,list,hold)=>{ host.innerHTML=`<div class="figs"></div>`; const g=host.firstChild;
    list.forEach(ex=>{ const c=document.createElement("div"); c.className="figc"; const s=document.createElement("div"); s.className="figv"; c.appendChild(s);
      c.insertAdjacentHTML("beforeend",`<b>${ex.name}</b><span class="chip">${hold?"Hold 30 s each side":ex.reps}</span><span class="small muted">${ex.tip}</span>`);
      g.appendChild(c); exPlayer(ex,s); }); };
  if(wu) exGrid(wu,EX_PRE,false);
  if(st) exGrid(st,EX_POST,true);
  if(dr){ if(style==="real") chooser(dr,DRILLS,s=>s.title.split(" · ")[0]);
    else { dr.innerHTML=""; DRILLS.forEach(d=>{ const box=document.createElement("div"); box.className="pb";
      box.innerHTML=`<div class="pb-h"><b>${d.title}</b></div><div class="stage"></div>${tipsList(d.tips)}`; dr.appendChild(box); courtPlayer(d,box.querySelector(".stage"),false); }); } }
}
window.PBAnim={drawScene,buildSim,EX_PRE,EX_POST};
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount();
})();
