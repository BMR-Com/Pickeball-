/* Game-night weather for Windsong Ranch, Prosper TX — Open-Meteo (free, no key). */
(function(){
"use strict";
const LAT=33.222, LON=-96.848;
const URL=`https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}`+
  `&hourly=temperature_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,relative_humidity_2m`+
  `&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America%2FChicago&forecast_days=16`;

/* ---------- animated icons ---------- */
const MOON=`<g><circle cx="44" cy="36" r="18" fill="#ffe58a"/><circle cx="54" cy="30" r="16" style="fill:var(--wxbg)"/>
  <animateTransform attributeName="transform" type="translate" values="0,0;0,-2;0,0" dur="5s" repeatCount="indefinite"/></g>
  <g fill="#fff">${[[16,18],[78,14],[86,44],[22,52]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="1.6"><animate attributeName="opacity" values="1;.2;1" dur="${2+i*.7}s" repeatCount="indefinite"/></circle>`).join("")}</g>`;
const CLOUD=(x=0,y=0,c="#e9eef5",drift=true)=>`<g transform="translate(${x} ${y})">${drift?`<animateTransform attributeName="transform" type="translate" values="${x},${y};${x+6},${y};${x},${y}" dur="7s" repeatCount="indefinite"/>`:""}
  <path d="M20 60 a14 14 0 0 1 4-27 a20 20 0 0 1 38-4 a15 15 0 0 1 16 31 z" fill="${c}"/></g>`;
const RAIN=(n=5)=>`<g stroke="#5aa9ff" stroke-width="3" stroke-linecap="round">${Array.from({length:n},(_,i)=>{const x=24+i*11;return `<line x1="${x}" y1="66" x2="${x-4}" y2="76"><animateTransform attributeName="transform" type="translate" values="0,-6;0,14" dur="${.7+i%3*.15}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="${.7+i%3*.15}s" repeatCount="indefinite"/></line>`}).join("")}</g>`;
const SNOW=`<g fill="#fff">${[24,40,56,72].map((x,i)=>`<circle cx="${x}" cy="70" r="3"><animate attributeName="cy" values="64;86" dur="${1.6+i*.3}s" repeatCount="indefinite"/></circle>`).join("")}</g>`;
const BOLT=`<path d="M52 58 l-10 16 h8 l-6 14 l16 -20 h-8 l6 -10 z" fill="#ffcf3f"><animate attributeName="opacity" values="0;1;0;0;1;0" dur="2.4s" repeatCount="indefinite"/></path>`;
const FOG=`<g stroke="#cfd8e3" stroke-width="4" stroke-linecap="round">${[60,70,80].map((y,i)=>`<line x1="16" y1="${y}" x2="84" y2="${y}"><animateTransform attributeName="transform" type="translate" values="-4,0;4,0;-4,0" dur="${3+i}s" repeatCount="indefinite"/></line>`).join("")}</g>`;
function icon(code){
  let inner;
  if(code<=1) inner=MOON;
  else if(code===2) inner=MOON+CLOUD(14,14);
  else if(code===3) inner=CLOUD(4,6,"#c9d3df")+CLOUD(18,16);
  else if(code===45||code===48) inner=CLOUD(8,4,"#c9d3df",false)+FOG;
  else if(code>=95) inner=CLOUD(8,0,"#9aa7b6")+BOLT+RAIN(3);
  else if((code>=71&&code<=77)||code===85||code===86) inner=CLOUD(8,0)+SNOW;
  else if(code>=51) inner=CLOUD(8,0,"#b8c4d2")+RAIN(code>=63||code>=81?6:4);
  else inner=MOON;
  return `<svg viewBox="0 0 100 100" class="wxi">${inner}</svg>`;
}
const WMO={0:"Clear",1:"Mostly clear",2:"Partly cloudy",3:"Overcast",45:"Fog",48:"Freezing fog",51:"Light drizzle",53:"Drizzle",55:"Heavy drizzle",56:"Freezing drizzle",57:"Freezing drizzle",61:"Light rain",63:"Rain",65:"Heavy rain",66:"Freezing rain",67:"Freezing rain",71:"Light snow",73:"Snow",75:"Heavy snow",77:"Snow grains",80:"Showers",81:"Showers",82:"Heavy showers",85:"Snow showers",86:"Snow showers",95:"Thunderstorm",96:"Thunderstorm + hail",99:"Thunderstorm + hail"};

/* ---------- gauges ---------- */
function thermo(f){
  const lo=20,hi=105, p=Math.max(0,Math.min(1,(f-lo)/(hi-lo))), h=70*p;
  const col=f<45?"#4f8ef7":f<60?"#39b3a8":f<80?"#1f8a4c":f<92?"#f2a93b":"#e0533d";
  return `<svg viewBox="0 0 40 100" class="g"><rect x="15" y="8" width="10" height="72" rx="5" fill="#eef1ec"/>
    <rect x="15" y="${80-h}" width="10" height="${h}" rx="5" fill="${col}"><animate attributeName="height" from="0" to="${h}" dur="1.2s" fill="freeze"/><animate attributeName="y" from="80" to="${80-h}" dur="1.2s" fill="freeze"/></rect>
    <circle cx="20" cy="84" r="11" fill="${col}"/></svg>`;
}
function rainDrop(pct){
  const h=60*pct/100;
  return `<svg viewBox="0 0 60 100" class="g"><defs><clipPath id="dropc"><path d="M30 8 C30 8 8 40 8 60 a22 22 0 0 0 44 0 C52 40 30 8 30 8z"/></clipPath></defs>
    <path d="M30 8 C30 8 8 40 8 60 a22 22 0 0 0 44 0 C52 40 30 8 30 8z" fill="#eef4ff" stroke="#9cc4ff" stroke-width="2"/>
    <g clip-path="url(#dropc)"><rect x="0" y="${82-h}" width="60" height="${h+2}" fill="#5aa9ff">
      <animate attributeName="y" values="${82-h};${80-h};${82-h}" dur="2.5s" repeatCount="indefinite"/></rect></g>
    <text x="30" y="66" text-anchor="middle" font-size="15" font-weight="800" fill="#15315e">${pct}%</text></svg>`;
}
function windSock(mph,gust){
  const ang=Math.max(0,Math.min(80,90-mph*3.2)); // 90 = limp, 0 = straight out
  const flap=Math.min(8,2+gust/5);
  return `<svg viewBox="0 0 100 100" class="g"><line x1="18" y1="8" x2="18" y2="70" stroke="#7b8a80" stroke-width="4" stroke-linecap="round"/>
    <g transform="rotate(${ang} 18 12)"><g><animateTransform attributeName="transform" type="rotate" values="${-flap} 18 12;${flap} 18 12;${-flap} 18 12" dur="${Math.max(.6,2.4-mph/15)}s" repeatCount="indefinite"/>
      <path d="M18 5 L78 8 L78 16 L18 19 Z" fill="#ff7a59"/><path d="M33 5.8 L33 18.2 M48 6.5 L48 17.5 M63 7.2 L63 16.8" stroke="#fff" stroke-width="5"/></g></g>
    <text x="62" y="92" text-anchor="middle" font-size="20" font-weight="800" fill="#15231b">${Math.round(mph)}<tspan font-size="11" font-weight="600" fill="#66746b"> mph</tspan></text></svg>`;
}

/* ---------- verdict ---------- */
function verdict(w){
  const r=[];
  let level=0; // 0 good, 1 caution, 2 likely off
  if(w.code>=95){ level=2; r.push("⛈️ Thunderstorms forecast — lightning means no outdoor play."); }
  if(w.pop>=60||w.precip>=0.05){ level=Math.max(level,2); r.push(`🌧️ ${w.pop}% rain chance — wet courts are slippery.`); }
  else if(w.pop>=30){ level=Math.max(level,1); r.push(`🌦️ ${w.pop}% rain chance — check the sky before heading out.`); }
  if(w.gust>=28||w.wind>=20){ level=Math.max(level,2); r.push(`💨 Gusts ~${Math.round(w.gust)} mph — ball will fly; most groups skip it.`); }
  else if(w.gust>=18||w.wind>=12){ level=Math.max(level,1); r.push(`🌬️ Breezy (gusts ${Math.round(w.gust)} mph) — play low, skip lobs into the wind.`); }
  if(w.feels<=35){ level=Math.max(level,1); r.push(`🥶 Feels like ${Math.round(w.feels)}°F — layers, gloves, extra warm-up. Balls get brittle in the cold.`); }
  else if(w.feels<=50){ r.push(`🧥 Feels like ${Math.round(w.feels)}°F — bring a jacket for between games.`); }
  if(w.feels>=95){ level=Math.max(level,1); r.push(`🥵 Feels like ${Math.round(w.feels)}°F — extra water, shade breaks.`); }
  if(!r.length) r.push("😎 Nice evening for pickleball.");
  const head=["✅ Good to play","⚠️ Playable — be ready","❌ Likely a washout"][level];
  return {level,head,reasons:r};
}

/* ---------- render ---------- */
let cache=null, cacheAt=0;
async function getData(){
  if(cache&&Date.now()-cacheAt<30*60e3) return cache;
  const r=await fetch(URL); if(!r.ok) throw new Error("weather "+r.status);
  cache=await r.json(); cacheAt=Date.now(); return cache;
}
function ymd(d){ return `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,"0")}-${String(d.getUTCDate()).padStart(2,"0")}`; }
function hourLabel(h){ return (h%12||12)+(h<12?"a":"p"); }

window.PBWeather = { last:null, async render(gd){
  const el=document.getElementById("weather"); if(!el) return;
  try{
    const d=await getData(), H=d.hourly, day=ymd(gd);
    const idx=h=>H.time.indexOf(`${day}T${String(h).padStart(2,"0")}:00`);
    const i20=idx(20), i21=idx(21);
    if(i20<0){ el.innerHTML=`<div class="small muted">Forecast not available yet for this date.</div>`; return; }
    const pick=(k)=>[i20,i21].filter(i=>i>=0).map(i=>H[k][i]);
    const max=a=>Math.max(...a), avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
    const w={ temp:avg(pick("temperature_2m")), feels:avg(pick("apparent_temperature")), pop:Math.round(max(pick("precipitation_probability").map(v=>v||0))),
      precip:max(pick("precipitation")), wind:max(pick("wind_speed_10m")), gust:max(pick("wind_gusts_10m")), hum:Math.round(avg(pick("relative_humidity_2m"))),
      code:max(pick("weather_code")) };
    const v=verdict(w); this.last={...w,verdict:v};
    const strip=[17,18,19,20,21,22].map(h=>{ const i=idx(h); if(i<0) return "";
      const game=h===20||h===21;
      return `<div class="wxh${game?" on":""}"><span>${hourLabel(h)}</span>${icon(H.weather_code[i])}<b>${Math.round(H.temperature_2m[i])}°</b><span class="pp">💧${H.precipitation_probability[i]??0}%</span></div>`; }).join("");
    el.innerHTML=`
      <div class="wxtop lvl${v.level}">
        <div class="wxbig">${icon(w.code)}</div>
        <div><div class="wxv">${v.head}</div><div class="wxd">${WMO[w.code]||""} · ${Math.round(w.temp)}°F</div></div>
      </div>
      <div class="wxg">
        <div>${thermo(w.feels)}<b>${Math.round(w.feels)}°F</b><span>feels like</span></div>
        <div>${rainDrop(w.pop)}<b>${w.pop>=50?"Wet":w.pop>=25?"Maybe":"Dry"}</b><span>rain chance</span></div>
        <div>${windSock(w.wind,w.gust)}<b>${w.gust>=28?"Gusty":w.gust>=18?"Breezy":"Calm"}</b><span>gusts ${Math.round(w.gust)} mph</span></div>
      </div>
      <ul class="tl">${v.reasons.map(x=>`<li>${x}</li>`).join("")}</ul>
      <div class="wxstrip">${strip}</div>
      <div class="small muted" style="margin-top:6px">Forecast for 8–9 PM CT, Windsong Ranch · humidity ${w.hum}% · Open-Meteo · updates every 30 min</div>`;
    if(typeof window.onWeather==="function") window.onWeather(this.last);
  }catch(e){ el.innerHTML=`<div class="small muted">Weather unavailable right now — try again shortly.</div>`; }
}};
})();
