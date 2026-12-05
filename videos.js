/* Windsong Pickleball — real-video mode (default). Clips live in /videos. */
(function(){
"use strict";
if((window.PB_STYLE||"video")!=="video") return;
const V=(f,title,sub,tips)=>({f,title,sub,tips});
const DOUBLES=[
 V("doubles-1-getting-to-net","1 · Getting to the net","First three shots + third-shot drop",["Serve deep, then <b>stay back</b> — the return must bounce.","Return deep and high, then walk up to the kitchen line.","3rd shot: soft drop into the kitchen, then step in <b>together</b>."]),
 V("doubles-2-move-as-pair","2 · Move as a pair","The rope, middle ball to the forehand, stacking",["Stay ~8 ft apart and slide <b>as one</b> toward the ball.","Middle ball: the <b>forehand in the middle</b> takes it — call it early.","Stacking keeps both forehands in the middle."]),
 V("doubles-3-dinking","3 · Dinking game","Cross-court dinks, soft beats hard",["Dink <b>diagonally</b> — longer court, lower net.","Soft grip, paddle out front, lift from the shoulder.","Wait for a ball above the net before attacking."]),
 V("doubles-4-attack-reset","4 · Attack & reset","Pop-up at the feet, mid-court reset",["Attack only balls <b>above net height</b> — hit down at the feet.","Caught mid-court? <b>Split-step</b> and block soft into the kitchen.","Step in after each good reset."]),
 V("doubles-5-lob-switch-poach","5 · Lob, switch & poach","Cover lobs, poach weak balls, target the weaker side",["Lobbed? Call <b>\"Switch!\"</b> — the diagonal partner runs it down.","Poach only <b>high, slow</b> balls — and commit fully.","Partner slides behind to cover the open side."]),
 V("doubles-6-drills-fun","6 · Drills & fun formats","Deep serves, King of the Court, round-robin",["Deep serves to the backhand pin the returner back.","King of the Court: winners stay, losers rotate.","Round-robin: new partner every game."])
];
const PRE=[
 V("pregame-1-lower-body","Lower body","Leg swings, walking lunges, calf raises",["10 leg swings each side","8 lunges each leg","15 calf raises"]),
 V("pregame-2-cardio-footwork","Cardio + footwork","High knees, butt kicks, split step",["20 s high knees","20 s butt kicks","10 split steps"]),
 V("pregame-3-arms-dinks","Arms + swings","Arm circles, shadow swings, easy dinks",["10 arm circles each way","10 shadow forehands + backhands","2 min easy dinks with your partner"])
];
const POST=[
 V("postgame-1-walk-lower","Walk + lower body","Easy walk, calf stretch, hamstring hinge",["2-min easy walk","Calf stretch 30 s each side","Hamstring hinge 30 s each side"]),
 V("postgame-2-legs-hips","Legs + hips","Quad pull, kneeling hip-flexor",["Quad pull 30 s each side","Kneeling hip-flexor 30 s each side"]),
 V("postgame-3-upper-cooldown","Upper body cool-down","Chest & shoulder opener, forearm & wrist",["Chest opener 30 s","Forearm & wrist 30 s each arm"])
];
function card(v,opts={}){
  return `<div class="vcard">
    <video class="vid-el" src="videos/${v.f}.mp4" poster="videos/posters/${v.f}.jpg" muted loop playsinline preload="${opts.eager?"metadata":"none"}" controls></video>
    <div class="vmeta"><b>${v.title}</b><div class="small muted">${v.sub}</div>
    ${v.tips?`<ul class="tl">${v.tips.map(t=>`<li>${t}</li>`).join("")}</ul>`:""}</div></div>`;
}
function chooser(host,list){
  host.innerHTML=`<div class="choices hs">${list.map((v,i)=>`<button data-i="${i}" class="${i===0?"on":""}">${v.title.replace(/^\d+ · /,"")}</button>`).join("")}</div><div class="view"></div>
    <div class="btns" style="margin-top:8px;justify-content:space-between"><button class="b-ghost prev">‹ Prev</button><span class="small muted pos"></span><button class="b-lime next">Next ›</button></div>`;
  let cur=0;
  const show=(i,user)=>{ cur=(i+list.length)%list.length; host.querySelector(".view").innerHTML=card(list[cur],{eager:true});
    host.querySelectorAll(".choices button").forEach(b=>b.classList.toggle("on",+b.dataset.i===cur));
    host.querySelector(".pos").textContent=`${cur+1} / ${list.length}`; watch(); if(user){ const v=host.querySelector("video"); v.play().catch(()=>{}); } };
  host.querySelectorAll(".choices button").forEach(b=>b.onclick=()=>show(+b.dataset.i,true));
  host.querySelector(".prev").onclick=()=>show(cur-1,true); host.querySelector(".next").onclick=()=>show(cur+1,true);
  show(0,false);
}
// autoplay (muted) when on screen, pause when scrolled away — saves data & battery
const io="IntersectionObserver" in window? new IntersectionObserver(es=>es.forEach(e=>{ const v=e.target;
  if(e.isIntersecting){ if(v.preload==="none") v.preload="metadata"; v.play().catch(()=>{}); } else v.pause(); }),{threshold:0.5}) : null;
function watch(){ document.querySelectorAll("video.vid-el").forEach(v=>{ if(!v.__w){ v.__w=1; if(io) io.observe(v); } }); }
function mount(){
  const dp=document.getElementById("playbook"), wu=document.getElementById("warmup"), st=document.getElementById("stretches"), dr=document.getElementById("drills");
  if(dp) chooser(dp,DOUBLES);
  if(wu) wu.innerHTML=`<div class="vlist">${PRE.map(v=>card(v)).join("")}</div>`;
  if(st) st.innerHTML=`<div class="vlist">${POST.map(v=>card(v)).join("")}</div>`;
  if(dr) dr.innerHTML=`<div class="vlist">${card(DOUBLES[5])}</div>`;
  watch();
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount();
})();
