/* Frisco Badminton — content sections: playbook (videos + animated diagrams), tips, warm-up, post-game, fun, gear, after-game, ideas */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let STYLE="video"; try{ STYLE=localStorage.getItem("bd_style")||"video"; }catch(e){}

/* ---------------- VIDEOS ---------------- */
const VID=(f,title,sub,tips)=>({f,title,sub,tips});
const PLAY_V=[
 VID("badminton-3-doubles-serve","Serve & return","Low serve, net rush, attacking the return",["Serve <b>low and short</b> — just over the tape.","Server's partner stands <b>behind</b>, ready for the lift.","Returner: attack any serve that floats — push or net-kill."]),
 VID("badminton-7-low-flick-serve","Low & flick serve","Same action, two different serves",["Hit the low serve with a <b>push</b>, not a swing.","Flick only now and then — same set-up, quick wrist.","Watch the returner's feet: flick when they lean in."]),
 VID("badminton-4-doubles-formation","Formation","Front–back to attack, side-by-side to defend",["You smash or drop → go <b>front–back</b>.","You lift → go <b>side-by-side</b>.","Talk: \"Front!\", \"Back!\", \"Sides!\"."]),
 VID("badminton-12-rotation","Rotation & follow-up","Who moves where after each shot",["Smasher stays back, partner takes the net.","Net player can't reach? Lift and rotate to sides.","Rotate in a circle — never both on the same side."]),
 VID("badminton-5-doubles-attack","Attack, defend & deceive","Keep the shuttle going down",["Keep hitting <b>down</b> — flat drives, smashes, net kills.","Defend with a short backswing, block to the net.","Disguise: same preparation for drop and smash."]),
 VID("badminton-9-smash-setup","Smash set-up","Get behind the shuttle first",["Get <b>behind</b> the shuttle — side-on, racket up.","Hit at the highest point, slightly in front.","Steep half-smashes beat flat, slow full smashes."]),
 VID("badminton-8-net-kill-drop","Net kill & drop","Win the front court",["Racket up at the net — take it <b>early</b>, above the tape.","Net kill = short tap, not a swing.","Drops: slow and close to the tape, then follow in."]),
 VID("badminton-10-defend-smash","Defending the smash","Low stance, racket in front",["Lower your stance, racket <b>in front</b> at chest height.","Backhand grip covers most of the body.","Block short to the net or drive flat to the sides."]),
 VID("badminton-11-deception","Deception","Hold, then hit",["Hold the racket back a split second longer.","Same body shape for clear, drop and smash.","Use it sparingly — it works best when it's a surprise."])
];
const PRE_V=[ VID("badminton-1-warmup-lower","Warm-up: lower body + cardio","Jog, lunges, high knees, side shuffles",["2-min light jog","8 lunges each leg","20 s high knees + side shuffles"]),
              VID("badminton-2-warmup-upper","Warm-up: upper body + footwork + shadow","Arm circles, shuttle runs, shadow swings",["10 arm circles each way","Shadow footwork to the 4 corners","10 shadow smashes, 10 backhand clears"]) ];
const POST_V=[ VID("badminton-6-postgame","Post-game: 5 stretches","Calves, hamstrings, quads, hips, shoulders",["Hold each ~30 s","Breathe, no bouncing","Finish with forearm & wrist"]) ];

function vcard(v){ return `<div class="vcard"><video class="vid-el" src="videos/${v.f}.mp4" poster="videos/posters/${v.f}.jpg" muted loop playsinline preload="none" controls></video>
  <div class="vmeta"><b>${v.title}</b><div class="small muted">${v.sub}</div><ul class="tl">${v.tips.map(t=>`<li>${t}</li>`).join("")}</ul></div></div>`; }
const io="IntersectionObserver" in window? new IntersectionObserver(es=>es.forEach(e=>{ const v=e.target; if(v.tagName!=="VIDEO"){ try{ e.isIntersecting? v.unpauseAnimations():v.pauseAnimations(); }catch(_){} return; }
  if(e.isIntersecting){ if(v.preload==="none") v.preload="metadata"; v.play().catch(()=>{}); } else v.pause(); }),{threshold:0.4}) : null;
function watch(){ document.querySelectorAll("video.vid-el, svg.anim").forEach(v=>{ if(!v.__w){ v.__w=1; if(io) io.observe(v); } }); }

/* ---------------- ANIMATED DIAGRAMS (top-down doubles court) ---------------- */
// Court coords: x 20..420 (length 13.4 m), y 20..200 (width 6.1 m), net x=220.
function court(){
  const L=(x1,y1,x2,y2,w=2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="${w}"/>`;
  return `<rect x="4" y="4" width="432" height="212" rx="10" fill="#1f6e54"/><rect x="20" y="20" width="400" height="180" fill="#2a8a68"/>`+
   L(20,20,420,20)+L(20,200,420,200)+L(20,20,20,200)+L(420,20,420,200)+L(20,34,420,34,1.4)+L(20,186,420,186,1.4)+
   L(161,20,161,200)+L(279,20,279,200)+L(43,20,43,200,1.4)+L(397,20,397,200,1.4)+L(20,110,161,110)+L(279,110,420,110)+
   `<line x1="220" y1="10" x2="220" y2="210" stroke="#f4f4f4" stroke-width="4"/><line x1="220" y1="10" x2="220" y2="210" stroke="#222" stroke-width="1" stroke-dasharray="2 3" opacity=".6"/>`;
}
const kt=kf=>kf.map(k=>+k[0].toFixed(4)).join(";");
const mv=(kf,dur)=>`<animateTransform attributeName="transform" type="translate" dur="${dur}s" repeatCount="indefinite" keyTimes="${kt(kf)}" values="${kf.map(k=>`${k[1]},${k[2]}`).join(";")}"/>`;
function player(p,dur){ const A=p.team==="A"; return `<g>${mv(p.kf,dur)}<circle r="12" fill="${A?"#0f5132":"#2456a6"}" stroke="${A?"#7ed957":"#8fb6ff"}" stroke-width="3"/><text y="4.5" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${p.label}</text></g>`; }
function shuttle(kf,dur){
  const sh=`<g>${mv(kf,dur)}<ellipse rx="4" ry="2" fill="#000" opacity=".25"/></g>`;
  const b=`<g>${mv(kf.map(k=>[k[0],k[1],k[2]-k[3]*26]),dur)}<circle r="3.2" fill="#fff"/><path d="M-3 -1 L-9 -5 L-9 5 L-3 1 Z" fill="#fff" opacity=".9"/></g>`;
  return sh+b;
}
function caps(cs,dur){ return cs.map(([a,b,t])=>{ const e=.002; let ks,vs; if(a<=0&&b>=1){ks=[0,1];vs=[1,1];} else if(a<=0){ks=[0,b,b+e,1];vs=[1,1,0,0];} else if(b>=1){ks=[0,a-e,a,1];vs=[0,0,1,1];} else {ks=[0,a-e,a,b,b+e,1];vs=[0,0,1,1,0,0];}
  return `<g opacity="${a<=0?1:0}"><animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" keyTimes="${ks.join(";")}" values="${vs.join(";")}"/><rect x="40" y="186" width="360" height="26" rx="13" fill="#15231b" opacity=".85"/><text x="220" y="203.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">${t}</text></g>`; }).join(""); }
function scene(s){ return `<svg viewBox="0 0 440 220" class="anim" role="img" aria-label="${esc(s.title)}">${court()}${s.extra||""}${s.players.map(p=>player(p,s.dur)).join("")}${s.sh?shuttle(s.sh,s.dur):""}${caps(s.caps||[],s.dur)}</svg>`; }
const P=(label,team,kf)=>({label,team,kf});
const DIAG=[
 {title:"Front–back when you attack",dur:7,tips:["A1 smashes from the back, A2 moves to the front (T-zone).","Front player: racket up, kill anything that comes short.","Opponents defend side-by-side."],
  players:[P("A1","A",[[0,95,110],[.35,60,80],[1,60,80]]),P("A2","A",[[0,95,150],[.35,170,110],[1,170,110]]),P("B1","B",[[0,330,70],[1,330,70]]),P("B2","B",[[0,330,150],[1,330,150]])],
  sh:[[0,300,90,1.6],[.35,62,80,1.4],[.5,320,72,.4],[.6,326,72,.3],[.75,240,100,.35],[.85,190,108,.4],[1,330,140,0]],
  caps:[[0,.35,"Lift comes to A1 at the back"],[.35,.6,"A1 smashes — A2 runs to the net"],[.6,1,"Weak block? A2 kills it at the net"]]},
 {title:"Side-by-side when you defend",dur:7,tips:["You lifted → both move to the middle, side-by-side.","Each covers own half, front to back.","Racket in front, low stance, block or drive back."],
  players:[P("A1","A",[[0,150,110],[.3,105,70],[1,105,70]]),P("A2","A",[[0,70,110],[.3,105,150],[1,105,150]]),P("B1","B",[[0,300,110],[.3,385,110],[1,385,110]]),P("B2","B",[[0,330,150],[.3,270,110],[1,270,110]])],
  sh:[[0,160,105,.3],[.3,380,108,1.8],[.45,385,110,1.4],[.6,110,148,.35],[.7,108,150,.4],[.85,280,112,.3],[1,330,140,0]],
  caps:[[0,.3,"A1 lifts to the back"],[.3,.6,"A pair goes SIDE-BY-SIDE"],[.6,1,"Smash comes — A2 blocks it back"]]},
 {title:"Rotation: defend → attack",dur:8,tips:["Get a short reply while defending? Attack it.","The player who hits down moves forward or back — partner fills the other spot.","Rotate in a circle; never both on one side."],
  players:[P("A1","A",[[0,105,70],[.35,105,70],[.6,165,105],[1,165,105]]),P("A2","A",[[0,105,150],[.35,105,150],[.6,70,130],[1,70,130]]),P("B1","B",[[0,280,110],[1,280,110]]),P("B2","B",[[0,385,110],[1,385,110]])],
  sh:[[0,380,110,1.4],[.3,108,72,.5],[.4,250,90,.3],[.5,150,120,.6],[.6,72,130,1],[.8,330,100,.1],[1,340,105,0]],
  caps:[[0,.35,"Side-by-side defence"],[.35,.6,"Short reply — A1 rushes the net"],[.6,1,"A2 goes back: now front–back, attacking"]]},
 {title:"Low serve & net rush",dur:6,tips:["Server stands near the short line, partner behind in the middle.","Low serve just over the tape.","Returner pushes past the server, then both rush forward."],
  players:[P("A1","A",[[0,170,130],[1,170,130]]),P("A2","A",[[0,110,110],[.3,110,110],[.55,95,70],[1,95,70]]),P("B1","B",[[0,282,85],[.2,265,85],[1,265,85]]),P("B2","B",[[0,350,110],[.3,330,140],[1,330,140]])],
  sh:[[0,172,128,.2],[.2,266,86,.25],[.45,110,75,.3],[.55,97,72,.4],[.8,240,110,.4],[1,330,135,.2]],
  caps:[[0,.2,"Low serve over the tape"],[.2,.55,"Return pushed past the server"],[.55,1,"Partner behind covers it"]]},
 {title:"Who takes the middle?",dur:6,tips:["Side-by-side: the player with the <b>forehand</b> in the middle takes it.","Front–back: the <b>back</b> player takes anything over the front player.","Call it early: \"Mine!\""],
  players:[P("A1","A",[[0,105,70],[.35,105,70],[.5,110,100],[1,105,70]]),P("A2","A",[[0,105,150],[1,105,150]]),P("B1","B",[[0,300,110],[1,300,110]]),P("B2","B",[[0,385,110],[1,385,110]])],
  sh:[[0,300,110,.5],[.45,112,108,.6],[.7,300,112,.6],[1,300,110,.5]],
  extra:`<g opacity="0"><animate attributeName="opacity" dur="6s" repeatCount="indefinite" keyTimes="0;0.3;0.32;0.62;0.64;1" values="0;0;1;1;0;0"/><rect x="120" y="70" width="58" height="22" rx="11" fill="#ffcf3f"/><text x="149" y="85" text-anchor="middle" font-size="12" font-weight="900" fill="#15231b">MINE!</text></g>`,
  caps:[[0,.35,"Drive down the middle…"],[.35,1,"Forehand-middle player calls & takes it"]]}
];
function chooser(host,list,render){
  host.innerHTML=`<div class="choices hs">${list.map((v,i)=>`<button data-i="${i}" class="${i===0?"on":""}">${esc(v.title)}</button>`).join("")}</div><div class="view"></div>
   <div class="btns" style="margin-top:8px;justify-content:space-between"><button class="b-ghost prev">‹ Prev</button><span class="small muted pos"></span><button class="b-lime next">Next ›</button></div>`;
  let cur=0; const show=(i,user)=>{ cur=(i+list.length)%list.length; host.querySelector(".view").innerHTML=render(list[cur]);
    host.querySelectorAll(".choices button").forEach(b=>b.classList.toggle("on",+b.dataset.i===cur)); host.querySelector(".pos").textContent=`${cur+1} / ${list.length}`; watch();
    if(user){ const v=host.querySelector("video"); if(v){ v.preload="metadata"; v.play().catch(()=>{}); } } };
  host.querySelectorAll(".choices button").forEach(b=>b.onclick=()=>show(+b.dataset.i,true));
  host.querySelector(".prev").onclick=()=>show(cur-1,true); host.querySelector(".next").onclick=()=>show(cur+1,true); show(0,false);
}

/* ---------------- TIPS / FUN / HANGOUT / IDEAS ---------------- */
const TIPS=["Racket up! Most doubles points are lost with the racket down.","Serve low and tight — a high serve in doubles is a free smash.","Smash or drop? Then follow in — your partner takes the back.","Lifting? Lift high and deep to the corners, then go side-by-side.","Hit flat drives to the body when both opponents are back.","Split-step every time your opponent hits.","At the net, take the shuttle early — above the tape — and tap, don't swing.","Defending a smash: backhand grip, racket in front, block short.","Change pace: a slow drop after two smashes wins points.","Call it! \"Mine\", \"Yours\", \"Leave\" — silence loses doubles points.","Recover to base after every shot — center, slightly behind the short line.","Aim for the gap between partners, or straight at the hip."];
const FUN=[["👑","King of the court","Winners stay on court 1, challengers rotate in. First to 11."],["🔀","Round-robin","New partner every game — everyone plays with everyone."],["⚡","11-point sprints","Quick games to 11, win by 1 — more rotations, more fun."],["🚫","No-smash game","Smashes banned — pure drops, drives and net play."],["🎯","Serve challenge","10 low serves each — count how many land in the front service zone."],["⬆️","Up & down the river","Winners move up a court, losers move down — 2 courts, 8 players."],["🙃","Wrong-hand rally","Last game of the day: first 3 points with your other hand."]];
const HANG=["☕ Coffee","🧋 Chai","🥤 Smoothie","🍕 Quick bite","🏠 Straight home"], HTIME=["15 min","30 min","1 hr"], IDEAS=["🎉 Fun format","⏰ Timing","🏸 Shuttles","☕ Hangout","🙋 Other"];
function choiceRow(el,opts,onPick,upd){ el.innerHTML=""; opts.forEach(o=>{ const b=document.createElement("button"); b.textContent=o; b.onclick=()=>{ [...el.children].forEach(c=>c.classList.remove("on")); b.classList.add("on"); onPick(o); upd(); }; el.appendChild(b); }); }

function mount(){
  // style switch
  document.querySelectorAll("[data-bd-style] button").forEach(b=>{ b.classList.toggle("on",b.dataset.s===STYLE);
    b.onclick=()=>{ try{ localStorage.setItem("bd_style",b.dataset.s); }catch(e){} STYLE=b.dataset.s; mountPlaybook(); document.querySelectorAll("[data-bd-style] button").forEach(x=>x.classList.toggle("on",x.dataset.s===STYLE)); }; });
  mountPlaybook();
  $("bdPreV").innerHTML=PRE_V.map(vcard).join(""); $("bdPostV").innerHTML=POST_V.map(vcard).join("");
  const di=Math.floor(Date.now()/864e5); $("bdTip").textContent="💡 "+TIPS[di%TIPS.length];
  const topics=[["Doubles rotation","badminton doubles rotation explained"],["Low serve","badminton doubles low serve technique"],["Smash defence","badminton doubles smash defence"],["Net play","badminton net kill tutorial"],["Footwork","badminton footwork doubles"],["Drives","badminton flat drive doubles"]];
  const wk=Math.floor(di/7), t1=topics[wk%topics.length], t2=topics[(wk+1)%topics.length];
  $("bdVids").innerHTML=[[`This week: ${t1[0]}`,"https://www.youtube.com/results?search_query="+encodeURIComponent(t1[1])],[`Next week: ${t2[0]}`,"https://www.youtube.com/results?search_query="+encodeURIComponent(t2[1])],["BWF Badminton on YouTube","https://www.youtube.com/results?search_query=BWF+TV+doubles+highlights"]]
    .map(([t,u])=>`<a class="vid" href="${u}" target="_blank" rel="noopener"><span class="pl">▶</span><b>${esc(t)}</b></a>`).join("");
  const f=FUN[di%FUN.length]; $("bdFunToday").textContent=`${f[0]} ${f[1]} — ${f[2]}`;
  $("bdFun").innerHTML=FUN.map(x=>`<div class="tile"><div class="e">${x[0]}</div><b>${esc(x[1])}</b><span class="small muted">${esc(x[2])}</span></div>`).join("");
  let hang=null,ht=null,it=null; const me=()=>{ try{ return localStorage.getItem("bd_me")||"Someone"; }catch(e){ return "Someone"; } };
  const upd=()=>{ $("bdHangShare").href="https://wa.me/?text="+encodeURIComponent(`☕ After badminton: ${me()} is up for ${hang||"…"}${ht&&hang!=="🏠 Straight home"?` (${ht})`:""}. Who's joining?`);
    $("bdIdeaShare").href="https://wa.me/?text="+encodeURIComponent(`💡 Badminton idea from ${me()}${it?` [${it}]`:""}: ${$("bdIdea").value.trim()||"…"}`);
    $("bdPool").href="https://wa.me/?text="+encodeURIComponent(`🏸 Shuttle pool: ${me()} is ordering a tube — who's in? Reply with how many.`); };
  choiceRow($("bdHang"),HANG,o=>hang=o,upd); choiceRow($("bdHangT"),HTIME,o=>ht=o,upd); choiceRow($("bdIdeaT"),IDEAS,o=>it=o,upd); $("bdIdea").addEventListener("input",upd); upd();
  watch();
}
function mountPlaybook(){
  const host=$("bdPlaybook");
  if(STYLE==="diagram") chooser(host,DIAG,s=>`<div class="pb-h" style="margin-top:8px"><b>${esc(s.title)}</b></div>${scene(s)}<ul class="tl">${s.tips.map(t=>`<li>${t}</li>`).join("")}</ul>`);
  else chooser(host,PLAY_V,vcard);
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount();
})();
