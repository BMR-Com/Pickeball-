/* Windsong Pickleball — "Realistic 3D" playbook.
   Three.js + rigged human models (Mixamo characters from the three.js examples, loaded from jsDelivr).
   Camera sits where the umpire would: at the side of the court, level with the net. */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";

const MODEL_BASE = (new URLSearchParams(location.search).get("models")) ||
  "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/models/gltf/";

/* ---------- court geometry (metres) ---------- */
const LEN = 13.41, WID = 6.10, KIT = 2.13;
const toW = (X, Y) => [ (X - 220) / 400 * LEN, (Y - 110) / 180 * WID ];   // playbook coords → world x,z
const ballY = (h) => 0.12 + h * 1.05;

/* ---------- helpers ---------- */
const V = () => new THREE.Vector3();
const Q = () => new THREE.Quaternion();
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
function sampleKf(kf, t, cols, smooth) {
  if (t <= kf[0][0]) return kf[0].slice(1, 1 + cols);
  for (let i = 0; i < kf.length - 1; i++) {
    const a = kf[i], b = kf[i + 1];
    if (t <= b[0]) { let u = (t - a[0]) / Math.max(1e-6, b[0] - a[0]); if (smooth) u = ease(u);
      const o = []; for (let c = 1; c <= cols; c++) o.push(lerp(a[c], b[c], u)); return o; }
  }
  return kf[kf.length - 1].slice(1, 1 + cols);
}

/* aim a bone so that its child ends up at target (world space) */
const _a = V(), _b = V(), _c = V(), _pq = Q(), _q = Q(), _m = Q();
function aimBone(bone, child, target) {
  bone.getWorldPosition(_a); child.getWorldPosition(_b);
  const v1 = _b.sub(_a).normalize(), v2 = _c.copy(target).sub(_a).normalize();
  if (v1.lengthSq() < 1e-8 || v2.lengthSq() < 1e-8) return;
  _q.setFromUnitVectors(v1, v2);
  bone.parent.getWorldQuaternion(_pq);
  _m.copy(_pq).invert().multiply(_q).multiply(_pq);
  bone.quaternion.premultiply(_m);
  bone.updateMatrixWorld(true);
}
/* 2-bone IK: upper → mid → end, reach target, bend toward pole */
const _S = V(), _E = V(), _H = V(), _T = V(), _P = V(), _d = V(), _pd = V();
function ik2(upper, mid, end, target, pole) {
  upper.getWorldPosition(_S); mid.getWorldPosition(_E); end.getWorldPosition(_H);
  const L1 = _S.distanceTo(_E), L2 = _E.distanceTo(_H);
  _T.copy(target); _d.copy(_T).sub(_S); let d = _d.length();
  const dm = clamp(d, Math.abs(L1 - L2) + 1e-3, L1 + L2 - 1e-3);
  _d.normalize(); _T.copy(_S).addScaledVector(_d, dm); d = dm;
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  _pd.copy(pole).sub(_S); _pd.addScaledVector(_d, -_pd.dot(_d)); if (_pd.lengthSq() < 1e-8) _pd.set(0, -1, 0); _pd.normalize();
  _P.copy(_S).addScaledVector(_d, a).addScaledVector(_pd, h);
  aimBone(upper, mid, _P);
  aimBone(mid, end, _T);
}

/* ---------- textures ---------- */
function netTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d");
  x.strokeStyle = "rgba(20,20,20,.9)"; x.lineWidth = 3;
  for (let i = 0; i <= 64; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 64); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(64, i); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(40, 3); return t;
}
function labelSprite(text, bg) {
  const c = document.createElement("canvas"); c.width = 128; c.height = 56; const x = c.getContext("2d");
  x.fillStyle = bg; x.beginPath(); x.roundRect(4, 4, 120, 40, 18); x.fill();
  x.beginPath(); x.moveTo(56, 44); x.lineTo(64, 54); x.lineTo(72, 44); x.fill();
  x.fillStyle = "#fff"; x.font = "800 26px system-ui"; x.textAlign = "center"; x.fillText(text, 64, 34);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true }));
  s.scale.set(0.8, 0.35, 1); s.renderOrder = 10; return s;
}

/* ---------- court ---------- */
function buildCourt(scene) {
  const g = new THREE.Group(); scene.add(g);
  const mat = (c, r = 0.9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const plane = (w, d, m, y = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); p.rotation.x = -Math.PI / 2; p.position.y = y; p.receiveShadow = true; g.add(p); return p; };
  plane(40, 30, mat(0x1d5a3c));                       // grounds
  plane(LEN + 6, WID + 5, mat(0x2f7a52), 0.001);      // apron
  plane(LEN, WID, mat(0x2f6fb5), 0.002);               // court
  const k1 = plane(KIT, WID, mat(0x4a8fd0), 0.003); k1.position.x = -KIT / 2;
  const k2 = plane(KIT, WID, mat(0x4a8fd0), 0.003); k2.position.x = KIT / 2;
  const white = mat(0xffffff, 0.6), lw = 0.05;
  const line = (x1, z1, x2, z2) => { const l = Math.hypot(x2 - x1, z2 - z1); const p = new THREE.Mesh(new THREE.PlaneGeometry(l + lw, lw), white);
    p.rotation.x = -Math.PI / 2; p.rotation.z = -Math.atan2(z2 - z1, x2 - x1); p.position.set((x1 + x2) / 2, 0.004, (z1 + z2) / 2); g.add(p); };
  const hx = LEN / 2, hz = WID / 2;
  line(-hx, -hz, hx, -hz); line(-hx, hz, hx, hz); line(-hx, -hz, -hx, hz); line(hx, -hz, hx, hz);
  line(-KIT, -hz, -KIT, hz); line(KIT, -hz, KIT, hz); line(-hx, 0, -KIT, 0); line(KIT, 0, hx, 0);
  // net
  const postM = mat(0x333333, 0.4);
  for (const z of [-hz - 0.3, hz + 0.3]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.95, 12), postM); p.position.set(0, 0.475, z); p.castShadow = true; g.add(p); }
  const netGeo = new THREE.PlaneGeometry(WID + 0.6, 0.86, 1, 1);
  const net = new THREE.Mesh(netGeo, new THREE.MeshStandardMaterial({ map: netTexture(), transparent: true, opacity: 0.85, side: THREE.DoubleSide, roughness: 1 }));
  net.rotation.y = Math.PI / 2; net.position.set(0, 0.43, 0); g.add(net);
  const tape = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.06, WID + 0.6), mat(0xffffff, 0.5)); tape.position.set(0, 0.88, 0); g.add(tape);
  // windscreen fence behind the far sideline + light poles
  const fence = new THREE.Mesh(new THREE.PlaneGeometry(LEN + 8, 3), mat(0x16352a, 1)); fence.position.set(0, 1.5, -hz - 3.2); g.add(fence);
  for (const x of [-LEN / 2 - 2, LEN / 2 + 2]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 7, 8), postM); p.position.set(x, 3.5, -hz - 3); g.add(p);
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 0.2), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4d0, emissiveIntensity: 1.5 })); l.position.set(x, 7, -hz - 2.9); g.add(l); }
  return g;
}

/* ---------- paddle ---------- */
function makePaddle(color) {
  const g = new THREE.Group();
  const shape = new THREE.Shape(); const w = 0.095, h = 0.13, r = 0.05;
  shape.moveTo(-w, -h + r); shape.lineTo(-w, h - r); shape.quadraticCurveTo(-w, h, -w + r, h); shape.lineTo(w - r, h); shape.quadraticCurveTo(w, h, w, h - r);
  shape.lineTo(w, -h + r); shape.quadraticCurveTo(w, -h, w - r, -h); shape.lineTo(-w + r, -h); shape.quadraticCurveTo(-w, -h, -w, -h + r);
  const face = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.014, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.004, bevelSegments: 2 }),
    new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.1 }));
  face.position.set(0, 0.22, -0.007); face.castShadow = true; g.add(face);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.017, 0.13, 10), new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 }));
  handle.position.y = 0.04; handle.castShadow = true; g.add(handle);
  return g;   // local +Y = along the paddle (handle → face), local Z = face normal
}

/* ---------- loading ---------- */
let assetsP = null;
function loadAssets(onProgress) {
  if (assetsP) return assetsP;
  const loader = new GLTFLoader();
  const ld = (f) => new Promise((res, rej) => loader.load(MODEL_BASE + f, res, (e) => onProgress && e.total && onProgress(f, e.loaded / e.total), rej));
  // Xbot: a full-body, motion-captured human rig with its own idle / run / walk clips
  assetsP = ld("Xbot.glb").then((x) => {
    const clip = (n) => x.animations.find((a) => a.name === n);
    return { model: x.scene, idle: clip("idle"), run: clip("run"), walk: clip("walk") };
  });
  return assetsP;
}

/* ---------- player ---------- */
const TEAMC = { A: 0x1f8a4c, B: 0x2f6fd6 };
function makePlayer(assets, scene, team, label, paddleCol, look) {
  const root = SkeletonUtils.clone(assets.model);
  // size from the skeleton (head → ankle), not the bind-pose bounding box
  root.updateMatrixWorld(true);
  const hb = root.getObjectByName("mixamorigHead"), fb = root.getObjectByName("mixamorigLeftFoot");
  const hy = hb.getWorldPosition(V()).y, fy = fb.getWorldPosition(V()).y;
  const s = 1.55 / Math.max(1e-6, hy - fy); root.scale.multiplyScalar(s);
  root.updateMatrixWorld(true); root.position.y -= fb.getWorldPosition(V()).y - 0.08;
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false;
    o.material = o.material.clone();
    if (/Joints/i.test(o.material.name)) { o.material.color.set(look.skin); o.material.roughness = 0.6; }
    else { o.material.color.set(look.suit); o.material.roughness = 0.5; o.material.metalness = 0.05; } } });
  const holder = new THREE.Group(); holder.add(root); scene.add(holder);
  const B = (n) => root.getObjectByName("mixamorig" + n);
  const bones = { hips: B("Hips"), spine: B("Spine1"), rArm: B("RightArm"), rFore: B("RightForeArm"), rHand: B("RightHand"),
    lArm: B("LeftArm"), lFore: B("LeftForeArm"), lHand: B("LeftHand"), rUp: B("RightUpLeg"), rLeg: B("RightLeg"), rFoot: B("RightFoot"),
    lUp: B("LeftUpLeg"), lLeg: B("LeftLeg"), lFoot: B("LeftFoot"), head: B("Head") };
  const mixer = new THREE.AnimationMixer(root);
  const aIdle = mixer.clipAction(assets.idle), aRun = mixer.clipAction(assets.run);
  aIdle.play(); aRun.play();
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.36, 32), new THREE.MeshBasicMaterial({ color: TEAMC[team], transparent: true, opacity: 0.85 }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.006; holder.add(ring);
  const tag = labelSprite(label, team === "A" ? "#1f8a4c" : "#2f6fd6"); tag.position.y = 2.15; holder.add(tag);
  const paddle = makePaddle(paddleCol); scene.add(paddle);
  return { holder, root, rootY0: root.position.y, bones, mixer, aIdle, aRun, paddle, team, heading: team === "A" ? Math.PI / 2 : -Math.PI / 2, hipsY0: bones.hips.position.y };
}

/* ---------- the stage ---------- */
export async function mountReal(host, sc, opts = {}) {
  const W = host.clientWidth || 360, H = Math.round(W * 0.6);
  const wrap = document.createElement("div"); wrap.className = "cv";
  const status = document.createElement("div"); status.className = "load3d"; status.textContent = "Loading 3D players…"; wrap.appendChild(status);
  const cap = document.createElement("div"); cap.className = "cap"; wrap.appendChild(cap);
  host.appendChild(wrap);

  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: !!opts.preserve });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); renderer.setSize(W, H);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.domElement.style.width = "100%"; renderer.domElement.style.height = "auto"; renderer.domElement.style.display = "block";
  wrap.insertBefore(renderer.domElement, cap);

  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0f2433); scene.fog = new THREE.Fog(0x0f2433, 22, 40);
  const cam = new THREE.PerspectiveCamera(44, W / H, 0.1, 100);
  cam.position.set(0, 2.1, 11.6); cam.lookAt(0, 0.9, -0.8);
  scene.add(new THREE.HemisphereLight(0xdfefff, 0x274a33, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(-5, 11, 7); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 8, bottom: -8, near: 1, far: 30 }); sun.shadow.bias = -0.0005;
  scene.add(sun);
  buildCourt(scene);
  // zones
  for (const z of (sc.zones || [])) {
    const [x1, z1] = toW(z[0], z[1]), [x2, z2] = toW(z[0] + z[2], z[1] + z[3]);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(x2 - x1), Math.abs(z2 - z1)), new THREE.MeshBasicMaterial({ color: z[5] === "#ff6b6b" ? 0xff6b6b : 0xffcf3f, transparent: true, opacity: 0.35 }));
    m.rotation.x = -Math.PI / 2; m.position.set((x1 + x2) / 2, 0.006, (z1 + z2) / 2); scene.add(m);
  }

  // ball
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.06, 20, 14), new THREE.MeshStandardMaterial({ color: 0xd8f03a, roughness: 0.55, emissive: 0x3a4a00, emissiveIntensity: 0.4 }));
  ball.castShadow = true; scene.add(ball);
  const trail = []; for (let i = 0; i < 8; i++) { const t = new THREE.Mesh(new THREE.SphereGeometry(0.05 * (1 - i / 9), 8, 6), new THREE.MeshBasicMaterial({ color: 0xe9ff7a, transparent: true, opacity: 0.35 * (1 - i / 8) })); scene.add(t); trail.push(t); }

  // controls
  const ctr = document.createElement("div"); ctr.className = "ctl";
  ctr.innerHTML = `<button aria-label="Play or pause">❚❚</button><input type="range" min="0" max="1000" value="0" aria-label="Scrub"><button>1×</button><button title="Camera">🎥</button>`;
  wrap.appendChild(ctr);
  const [pp, rg, sp, camBtn] = ctr.children;
  const st = { t: 0, playing: true, speed: 1, last: null, visible: true, camMode: 0, alive: true };
  pp.onclick = () => { st.playing = !st.playing; st.last = null; pp.textContent = st.playing ? "❚❚" : "▶"; };
  rg.oninput = () => { st.t = rg.value / 1000; st.playing = false; pp.textContent = "▶"; };
  sp.onclick = () => { st.speed = st.speed === 1 ? 0.5 : st.speed === 0.5 ? 0.25 : 1; sp.textContent = (st.speed === 1 ? "1" : st.speed === 0.5 ? "½" : "¼") + "×"; };
  const CAMS = [[0, 2.1, 11.6, 0, 0.9, -0.8], [-11.5, 3.2, 6.5, 1, 0.8, 0], [0, 15, 0.01, 0, 0, 0]];
  camBtn.onclick = () => { st.camMode = (st.camMode + 1) % CAMS.length; const c = CAMS[st.camMode]; cam.position.set(c[0], c[1], c[2]); cam.lookAt(c[3], c[4], c[5]); };
  renderer.domElement.onclick = () => pp.onclick();

  let assets;
  try { assets = await loadAssets((f, p) => { status.textContent = `Loading 3D players… ${Math.round(p * 100)}%`; }); }
  catch (e) { status.textContent = "Couldn't load 3D players — switch style to Cartoon or Simple."; return null; }
  status.remove();

  const PCOL = [0xff7a59, 0xffcf3f, 0x9b59b6, 0xe84393];
  const SKINS = [0xf1c7a5, 0x8d5a3b, 0xc98e63, 0xe0ac82];
  const SUITS = { A: [0x1f8a4c, 0x2aa35d], B: [0x2f6fd6, 0x3b7fe6] };
  let na = 0, nb = 0;
  const players = sc.players.map((p, i) => makePlayer(assets, scene, p.team, p.label, PCOL[i % 4],
    { skin: SKINS[i % 4], suit: SUITS[p.team][(p.team === "A" ? na++ : nb++) % 2] }));
  // contacts (when a player hits the ball)
  const contacts = [];
  if (sc.ball) for (let i = 0; i < sc.ball.length - 1; i++) { const [t, x, y, h] = sc.ball[i]; if (h > 1.8) continue;
    let best = -1, bd = 34; sc.players.forEach((p, j) => { const q = sampleKf(p.kf, t, 2, true); const d = Math.hypot(q[0] - x, q[1] - y); if (d < bd) { bd = d; best = j; } });
    if (best >= 0) contacts.push({ t, p: best, h, x, y }); }

  const up = new THREE.Vector3(0, 1, 0), fwd = V(), right = V(), sh = V(), tgt = V(), pole = V(), cur = V(), tmp = V(), foot = V(), foot2 = V();
  const ballPos = V(), trailPos = [];
  const dur = sc.dur;

  function pose(t) {
    const ts = t * dur;
    // ball
    let bp = null;
    if (sc.ball) { const b = sampleKf(sc.ball, t, 3, false), bs = sampleKf(sc.ball, t, 3, true); const h = (b[2] + bs[2]) / 2; const [x, z] = toW(b[0], b[1]);
      ballPos.set(x, ballY(h), z); ball.position.copy(ballPos); bp = ballPos; ball.visible = true;
      for (let i = 0; i < trail.length; i++) { const tt = Math.max(0, t - (i + 1) * 0.006); const b2 = sampleKf(sc.ball, tt, 3, false), b3 = sampleKf(sc.ball, tt, 3, true); const [x2, z2] = toW(b2[0], b2[1]); trail[i].position.set(x2, ballY((b2[2] + b3[2]) / 2), z2); }
    }
    players.forEach((pl, i) => {
      const p = sc.players[i];
      const q = sampleKf(p.kf, t, 2, true), q2 = sampleKf(p.kf, Math.min(1, t + 0.01), 2, true);
      const [x, z] = toW(q[0], q[1]), [x2, z2] = toW(q2[0], q2[1]);
      const vx = (x2 - x) / (0.01 * dur), vz = (z2 - z) / (0.01 * dur), speed = Math.hypot(vx, vz);
      pl.holder.position.set(x, 0, z);
      // heading: face the net, but turn toward the run when moving away from it fast
      const netH = pl.team === "A" ? Math.PI / 2 : -Math.PI / 2;
      let want = netH;
      const away = (pl.team === "A" ? -vx : vx);
      if (speed > 1.2 && away > 0.8) want = Math.atan2(vx, vz);
      else if (speed > 1.2) want = netH + clamp(Math.atan2(vx, vz) - netH, -0.6, 0.6);
      let dh = want - pl.heading; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
      pl.heading = st.playing ? pl.heading + dh * 0.25 : want;
      pl.root.rotation.y = pl.heading;
      // locomotion clips (deterministic for scrubbing)
      const run = clamp((speed - 0.4) / 2.2, 0, 1);
      pl.aIdle.setEffectiveWeight(1 - run); pl.aRun.setEffectiveWeight(run);
      pl.aIdle.time = (ts * 1.0) % pl.aIdle.getClip().duration;
      pl.aRun.time = (ts * clamp(speed / 3.2, 0.7, 1.3)) % pl.aRun.getClip().duration;
      pl.mixer.update(0);
      pl.root.updateMatrixWorld(true);

      const Bn = pl.bones;
      fwd.set(Math.sin(pl.heading), 0, Math.cos(pl.heading)); right.crossVectors(fwd, up); // player's right-hand side
      // athletic stance: lower hips, keep feet planted (leg IK)
      const crouch = 0; // (leg-IK crouch disabled: mocap idle already reads as a natural stance)
      pl.root.position.y = pl.rootY0; pl.root.updateMatrixWorld(true);
      if (crouch > 0.002 && !window.PB_NOLEGS) {
        Bn.lFoot.getWorldPosition(foot); Bn.rFoot.getWorldPosition(foot2);
        const fL = foot.clone(), fR = foot2.clone();
        pl.root.position.y = pl.rootY0 - crouch; pl.root.updateMatrixWorld(true);
        ik2(Bn.lUp, Bn.lLeg, Bn.lFoot, fL, tmp.copy(fL).addScaledVector(fwd, 1).setY(0.6));
        ik2(Bn.rUp, Bn.rLeg, Bn.rFoot, fR, tmp.copy(fR).addScaledVector(fwd, 1).setY(0.6));
      }
      if (window.PB_NOARMS) return;
      // arms: ready position (both hands in front, paddle up) unless running hard
      const ready = 1 - run * 0.7;
      Bn.rArm.getWorldPosition(sh);
      const hand = V(); Bn.rHand.getWorldPosition(hand);
      tgt.copy(sh).addScaledVector(fwd, 0.3).addScaledVector(right, 0.16).addScaledVector(up, -0.3);
      // swing around contacts
      let swing = 0;
      for (const c of contacts) { if (c.p !== i) continue; const dt = ts - c.t * dur; if (dt < -0.42 || dt > 0.38) continue;
        const u = dt < 0 ? dt / 0.42 : dt / 0.38; swing = 1;
        const [bx, bz] = toW(c.x, c.y); const side = (bx - x) * right.x + (bz - z) * right.z; // >0 forehand side
        const fh = side > -0.15, hi = c.h > 0.9, soft = c.h < 0.35 ? 0.55 : 1;
        let B, C, F;
        if (hi) { B = [-0.05, 0.25, 0.55]; C = [0.35, 0.2, 0.75]; F = [0.35, -0.2, -0.05]; }
        else if (fh) { B = [-0.25 * soft, 0.45, -0.3]; C = [0.42, 0.32, -0.25 + c.h * 0.35]; F = [0.3, -0.15 * soft, 0.25 * soft]; }
        else { B = [-0.05, -0.45 * soft, -0.15]; C = [0.42, -0.25, -0.22 + c.h * 0.3]; F = [0.3, 0.35 * soft, 0.2 * soft]; }
        const k = u < 0 ? ease(-u) : ease(u), P1 = C, P2 = u < 0 ? B : F;
        const o = [lerp(P1[0], P2[0], k), lerp(P1[1], P2[1], k), lerp(P1[2], P2[2], k)];
        const env = clamp(1 - Math.max(0, Math.abs(u) - 0.8) / 0.2, 0, 1);
        const sw = V().copy(sh).addScaledVector(fwd, o[0]).addScaledVector(right, o[1]).addScaledVector(up, o[2]);
        tgt.lerp(sw, env);
        // rotate torso into the swing
        const twist = (fh ? -1 : 1) * 0.35 * (u < 0 ? -k : k * 0.8) * env;
        Bn.spine.rotateY(twist); pl.root.updateMatrixWorld(true);
      }
      const w = swing ? 1 : ready;
      cur.copy(hand).lerp(tgt, w);
      ik2(Bn.rArm, Bn.rFore, Bn.rHand, cur, pole.copy(sh).addScaledVector(up, -0.6).addScaledVector(right, 0.5).addScaledVector(fwd, -0.3));
      // left hand: guard in front of the chest
      Bn.lArm.getWorldPosition(tmp); const lh = V(); Bn.lHand.getWorldPosition(lh);
      const lt = V().copy(tmp).addScaledVector(fwd, 0.26).addScaledVector(right, 0.16).addScaledVector(up, -0.32);
      ik2(Bn.lArm, Bn.lFore, Bn.lHand, lh.lerp(lt, ready * 0.85), V().copy(tmp).addScaledVector(up, -0.6).addScaledVector(right, -0.5).addScaledVector(fwd, -0.3));
      // paddle in the right hand, pointing along the forearm, face toward the ball / net
      const e = V(), hpos = V(); Bn.rFore.getWorldPosition(e); Bn.rHand.getWorldPosition(hpos);
      const dir = V().copy(hpos).sub(e).normalize();
      pl.paddle.position.copy(hpos).addScaledVector(dir, 0.04);
      const faceN = V().copy(fwd).addScaledVector(dir, -fwd.dot(dir)).normalize();
      const xAxis = V().crossVectors(dir, faceN).normalize();
      pl.paddle.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAxis, dir, faceN));
      pl.paddle.rotateX(-0.25);
    });
    // callouts → caption pill above the caption
    const capTxt = (sc.caps || []).find((c) => t >= c[0] && t <= c[1]);
    const co = (sc.callouts || []).find((c) => t >= c[0] && t <= c[1]);
    const txt = (co ? `🗣️ ${sc.players[co[2]].label}: “${co[3]}”  ·  ` : "") + (capTxt ? capTxt[2] : "");
    if (cap.textContent !== txt) cap.textContent = txt;
  }

  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((en) => { st.visible = en.isIntersecting; st.last = null; })) : null;
  if (io) io.observe(wrap);
  function frame(now) {
    if (!st.alive) return;
    requestAnimationFrame(frame);
    if (!st.visible) return;
    if (st.playing) { if (st.last != null) st.t = (st.t + (now - st.last) / 1000 * st.speed / dur) % 1; rg.value = Math.round(st.t * 1000); }
    st.last = now;
    pose(st.t); renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
  return {
    st, render: (t) => { st.t = t; pose(t); renderer.render(scene, cam); },
    dispose: () => { st.alive = false; if (io) io.disconnect(); players.forEach(p => p.mixer.stopAllAction()); renderer.dispose(); renderer.forceContextLoss(); wrap.remove(); }
  };
}
window.PBReal = { mountReal };
window.dispatchEvent(new Event("pbreal-ready"));
