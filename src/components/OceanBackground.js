import React, { useEffect, useRef } from "react";

/* ─── Load Three.js (same CDN as homepage) ─────────────────────────── */
const loadThree = () =>
  new Promise((res) => {
    if (window.THREE) return res(window.THREE);
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    s.onload = () => res(window.THREE);
    document.head.appendChild(s);
  });

/* ─── Inject global CSS once (same keyframes as homepage) ──────────── */
const injectCSS = () => {
  if (document.getElementById("ocean-global-css")) return;
  const s = document.createElement("style");
  s.id = "ocean-global-css";
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap');

    /* ── SF Pro Display system font (logo) ── */
    .sf-font {
      font-family: -apple-system, "SF Pro Display", "SF Pro Text",
                   "Helvetica Neue", BlinkMacSystemFont, system-ui, sans-serif !important;
    }

    /* ── Exact homepage keyframes ── */
    @keyframes hero-fade-up    { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
    @keyframes glow-cyan       { 0%,100%{box-shadow:0 0 12px rgba(0,212,255,.3),0 0 30px rgba(0,212,255,.1)} 50%{box-shadow:0 0 24px rgba(0,212,255,.65),0 0 60px rgba(0,212,255,.25)} }
    @keyframes glow-text-cyan  { 0%,100%{text-shadow:0 0 20px rgba(0,212,255,.5)} 50%{text-shadow:0 0 40px rgba(0,212,255,.9),0 0 80px rgba(0,212,255,.4)} }
    @keyframes stat-count      { from{opacity:0;transform:scale(.7) translateY(10px)} to{opacity:1;transform:scale(1) translateY(0)} }
    @keyframes live-dot        { 0%,100%{opacity:1;transform:scale(1);box-shadow:0 0 6px #00f5a0} 50%{opacity:.4;transform:scale(.7)} }
    @keyframes txn-slide-in    { from{opacity:0;transform:translateX(-20px)} to{opacity:1;transform:translateX(0)} }
    @keyframes border-breathe  { 0%,100%{border-color:rgba(0,212,255,.15)} 50%{border-color:rgba(0,212,255,.5)} }
    @keyframes grid-flow       { 0%{background-position:0 0} 100%{background-position:50px 50px} }
    @keyframes scan-line-h     { 0%{top:-5%} 100%{top:105%} }
    @keyframes particle-drift  { 0%{transform:translateY(0) translateX(0);opacity:.8} 50%{opacity:.4} 100%{transform:translateY(-80px) translateX(20px);opacity:0} }
    @keyframes ocean-float     { 0%,100%{transform:translateY(0) rotate(0deg)} 33%{transform:translateY(-12px) rotate(1deg)} 66%{transform:translateY(-6px) rotate(-.5deg)} }
    @keyframes ring-pulse      { 0%,100%{opacity:.2} 50%{opacity:.55} }
    @keyframes shimmer-bar     { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
    @keyframes page-pop        { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
    @keyframes card-pop        { from{opacity:0;transform:scale(.82) translateY(10px)} to{opacity:1;transform:scale(1) translateY(0)} }
    @keyframes row-slide       { from{opacity:0;transform:translateX(-14px)} to{opacity:1;transform:translateX(0)} }
    @keyframes orb-drift       { 0%{transform:translate(0,0) scale(1)} 40%{transform:translate(38px,-28px) scale(1.04)} 70%{transform:translate(-20px,18px) scale(.96)} 100%{transform:translate(0,0) scale(1)} }

    /* ── Page wrapper ── */
    .ocean-page {
      min-height: 100vh;
      background: linear-gradient(180deg, #020917 0%, #071428 55%, #020917 100%);
      color: #e0f4ff;
      position: relative;
      overflow-x: hidden;
      animation: page-pop .55s cubic-bezier(.22,.68,0,1.2) both;
    }

    /* ── Three.js canvas ── */
    .ocean-bg-canvas {
      position: absolute; top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none; z-index: 0;
    }

    /* ── CSS grid overlay (same as hero) ── */
    .ocean-grid-overlay {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(rgba(0,212,255,.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,212,255,.03) 1px, transparent 1px);
      background-size: 50px 50px;
      animation: grid-flow 8s linear infinite;
      pointer-events: none; z-index: 1;
    }

    /* ── Scan line (same as hero) ── */
    .ocean-scan-line {
      position: absolute; left: 0; right: 0; height: 3%;
      background: linear-gradient(180deg, transparent, rgba(0,212,255,.025), transparent);
      animation: scan-line-h 6s linear infinite;
      pointer-events: none; z-index: 2;
    }

    /* ── Floating CSS orbs ── */
    .ocean-orb {
      position: absolute; border-radius: 50%;
      pointer-events: none; z-index: 0;
      animation: orb-drift 14s ease-in-out infinite;
    }
    .ocean-orb-1 { width:520px; height:520px; top:-12%; right:-6%;  background:radial-gradient(circle,rgba(0,102,255,.07),transparent 70%); }
    .ocean-orb-2 { width:420px; height:420px; bottom:-10%; left:-6%; background:radial-gradient(circle,rgba(0,212,255,.05),transparent 70%); animation-duration:11s; animation-delay:-4s; }
    .ocean-orb-3 { width:300px; height:300px; top:40%; left:40%;    background:radial-gradient(circle,rgba(0,245,160,.03),transparent 70%); animation-duration:16s; animation-delay:-8s; }

    /* ── Content layer (above canvas) ── */
    .ocean-content { position: relative; z-index: 3; }

    /* ── Cards ── */
    .oc-card {
      background: rgba(10,31,61,.85);
      backdrop-filter: blur(16px);
      border: 1px solid rgba(0,212,255,.15);
      border-radius: 20px;
      animation: border-breathe 4s ease-in-out infinite;
      transition: border-color .22s, box-shadow .22s, transform .22s;
    }
    .oc-card:hover {
      border-color: rgba(0,212,255,.45) !important;
      box-shadow: 0 10px 36px rgba(0,100,200,.25);
      transform: translateY(-3px);
    }

    /* ── Stagger pop classes ── */
    .oc-pop-1 { animation: card-pop .55s cubic-bezier(.22,.68,0,1.2) .08s both; }
    .oc-pop-2 { animation: card-pop .55s cubic-bezier(.22,.68,0,1.2) .18s both; }
    .oc-pop-3 { animation: card-pop .55s cubic-bezier(.22,.68,0,1.2) .28s both; }
    .oc-pop-4 { animation: card-pop .55s cubic-bezier(.22,.68,0,1.2) .38s both; }
    .oc-pop-5 { animation: card-pop .55s cubic-bezier(.22,.68,0,1.2) .48s both; }
    .oc-pop-6 { animation: card-pop .55s cubic-bezier(.22,.68,0,1.2) .58s both; }

    /* ── Section labels ── */
    .oc-eyebrow {
      font-family: -apple-system, "SF Pro Display", "SF Pro Text", "Helvetica Neue", BlinkMacSystemFont, system-ui, sans-serif !important;
      font-size: 10px; font-weight: 700; letter-spacing: 3px;
      color: rgba(0,212,255,.5); text-transform: uppercase; margin-bottom: 6px;
    }
    .oc-title {
      font-family: -apple-system, "SF Pro Display", "SF Pro Text", "Helvetica Neue", BlinkMacSystemFont, system-ui, sans-serif !important;
      font-size: 26px; font-weight: 800; color: white;
      letter-spacing: -.4px; margin-bottom: 6px;
      animation: glow-text-cyan 5s ease-in-out infinite;
    }
    .oc-subtitle {
      font-family: -apple-system, "SF Pro Display", "SF Pro Text", "Helvetica Neue", BlinkMacSystemFont, system-ui, sans-serif !important;
      font-size: 13px; color: rgba(180,220,255,.42); font-weight: 400;
    }

    /* ── Table rows ── */
    .oc-tr { transition: background .18s; cursor: pointer; }
    .oc-tr:hover { background: rgba(0,212,255,.05) !important; }
    .oc-tr-anim { animation: row-slide .35s ease-out both; }

    /* ── Buttons ── */
    .oc-btn-primary {
      background: linear-gradient(135deg,#00d4ff,#0066ff);
      border: none; border-radius: 12px; color: white;
      font-family: -apple-system, "SF Pro Display", "SF Pro Text", "Helvetica Neue", BlinkMacSystemFont, system-ui, sans-serif !important; font-weight: 700; font-size: 14px;
      cursor: pointer; padding: 13px 28px;
      box-shadow: 0 8px 24px rgba(0,212,255,.32);
      transition: all .22s; letter-spacing: .3px;
      animation: glow-cyan 3s ease-in-out infinite;
    }
    .oc-btn-primary:hover { transform:translateY(-2px); box-shadow:0 14px 36px rgba(0,212,255,.52); }
    .oc-btn-secondary {
      background: rgba(0,212,255,.07); border: 1px solid rgba(0,212,255,.28); border-radius:12px;
      color: #00d4ff; font-family:-apple-system, "SF Pro Display", "SF Pro Text", "Helvetica Neue", BlinkMacSystemFont, system-ui, sans-serif !important; font-weight:700; font-size:14px;
      cursor:pointer; padding:12px 24px; transition:all .22s;
    }
    .oc-btn-secondary:hover { background:rgba(0,212,255,.14); border-color:#00d4ff; transform:translateY(-1px); }

    /* ── Badges ── */
    .oc-badge-buy  { background:rgba(0,245,160,.12);border:1px solid rgba(0,245,160,.3);color:#00f5a0;border-radius:6px;padding:3px 10px;font-size:11px;font-weight:700; }
    .oc-badge-sell { background:rgba(255,77,109,.12);border:1px solid rgba(255,77,109,.3);color:#ff4d6d;border-radius:6px;padding:3px 10px;font-size:11px;font-weight:700; }

    /* ── Input ── */
    .oc-input {
      background: rgba(0,212,255,.04); border: 1px solid rgba(0,212,255,.22);
      border-radius: 12px; padding: 13px 18px; color: #e0f4ff;
      font-family: -apple-system, "SF Pro Display", "SF Pro Text", "Helvetica Neue", BlinkMacSystemFont, system-ui, sans-serif !important; font-size: 13px;
      outline: none; transition: border-color .2s, box-shadow .2s; width: 100%; box-sizing: border-box;
    }
    .oc-input:focus { border-color:#00d4ff; box-shadow:0 0 0 3px rgba(0,212,255,.1); }
    .oc-input::placeholder { color:rgba(180,220,255,.28); }

    /* ── Select ── */
    .oc-select {
      background: rgba(0,212,255,.05); border: 1px solid rgba(0,212,255,.22);
      border-radius: 10px; padding: 11px 14px; color: #e0f4ff;
      font-family: -apple-system, "SF Pro Display", "SF Pro Text", "Helvetica Neue", BlinkMacSystemFont, system-ui, sans-serif !important; font-weight: 600; font-size: 13px;
      cursor: pointer; outline: none; width: 100%;
    }

    /* ── Filter pill ── */
    .oc-filter-btn {
      padding: 8px 18px; border-radius: 20px; cursor: pointer;
      font-family: -apple-system, "SF Pro Display", "SF Pro Text", "Helvetica Neue", BlinkMacSystemFont, system-ui, sans-serif !important; font-weight: 600; font-size: 12px;
      transition: all .2s; background: rgba(0,212,255,.04);
      border: 1px solid rgba(0,212,255,.18); color: rgba(180,220,255,.55);
    }
    .oc-filter-btn:hover, .oc-filter-btn.active {
      background:rgba(0,212,255,.15); border-color:#00d4ff; color:#00d4ff;
      box-shadow:0 0 16px rgba(0,212,255,.22);
    }

    /* ── Monospace numbers ── */
    .oc-mono { font-family: 'Space Mono', monospace !important; }

    /* ── Live dot (same as hero) ── */
    .oc-live-dot {
      width:7px; height:7px; border-radius:50%; background:#00f5a0;
      display:inline-block; animation: live-dot 1.4s ease-in-out infinite;
    }

    /* ── Global font override ── */
    *, *::before, *::after { font-family: -apple-system, "SF Pro Display", "SF Pro Text", "Helvetica Neue", BlinkMacSystemFont, system-ui, sans-serif !important; }
    .oc-mono, .oc-mono * { font-family:'Space Mono',monospace !important; }
  `;
  document.head.appendChild(s);
};

/* ─── The component ─────────────────────────────────────────────────── */
export default function OceanBackground() {
  const canvasRef = useRef(null);
  const animRef   = useRef(null);

  useEffect(() => {
    injectCSS();
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cleanup = () => {};

    loadThree().then((THREE) => {
      const W = window.innerWidth;
      const H = window.innerHeight;

      /* ── Renderer ── */
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const scene  = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, W / H, 0.1, 1000);
      camera.position.z = 4;

      /* ── Wave grid (ocean floor) — EXACT from homepage ── */
      const gridGeo = new THREE.PlaneGeometry(20, 20, 60, 60);
      const gridPos = gridGeo.attributes.position;
      const gridMat = new THREE.MeshBasicMaterial({ color: 0x003366, wireframe: true, transparent: true, opacity: 0.18 });
      const grid    = new THREE.Mesh(gridGeo, gridMat);
      grid.rotation.x = -Math.PI / 2.5;
      grid.position.y = -2.5;
      scene.add(grid);

      /* ── Floating particles — EXACT from homepage ── */
      const partGeo = new THREE.BufferGeometry();
      const COUNT   = 500;
      const pPos    = new Float32Array(COUNT * 3);
      const pCol    = new Float32Array(COUNT * 3);
      const pSpeeds = new Float32Array(COUNT);
      for (let i = 0; i < COUNT; i++) {
        pPos[i*3]   = (Math.random() - 0.5) * 16;
        pPos[i*3+1] = (Math.random() - 0.5) * 10;
        pPos[i*3+2] = (Math.random() - 0.5) * 8;
        pSpeeds[i]  = 0.002 + Math.random() * 0.006;
        const isCyan = Math.random() > 0.4;
        pCol[i*3]   = isCyan ? 0    : 0;
        pCol[i*3+1] = isCyan ? 0.83 : 0.4;
        pCol[i*3+2] = isCyan ? 1    : 1;
      }
      partGeo.setAttribute("position", new THREE.Float32BufferAttribute(pPos, 3));
      partGeo.setAttribute("color",    new THREE.Float32BufferAttribute(pCol, 3));
      const partMesh = new THREE.Points(partGeo, new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.75 }));
      scene.add(partMesh);

      /* ── Decorative torus rings — EXACT from homepage ── */
      [[1.4, 0x00d4ff, 0.10], [2.2, 0x0066ff, 0.07], [3.0, 0x00f5a0, 0.05]].forEach(([r, color, op]) => {
        const t = new THREE.Mesh(
          new THREE.TorusGeometry(r, 0.006, 8, 80),
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op })
        );
        t.rotation.x = Math.PI / 3;
        scene.add(t);
      });

      /* ── Nebula glow sphere — EXACT from homepage ── */
      const nebula = new THREE.Mesh(
        new THREE.SphereGeometry(3.5, 32, 32),
        new THREE.MeshBasicMaterial({ color: 0x002244, transparent: true, opacity: 0.22, side: THREE.BackSide })
      );
      scene.add(nebula);

      /* ── Lights — EXACT from homepage ── */
      scene.add(new THREE.AmbientLight(0x001133, 1));
      const cyanLight = new THREE.PointLight(0x00d4ff, 2, 12);
      cyanLight.position.set(3, 2, 3);
      scene.add(cyanLight);
      const blueLight = new THREE.PointLight(0x0044ff, 1.5, 10);
      blueLight.position.set(-4, -2, -3);
      scene.add(blueLight);

      /* ── Wave init Y — EXACT from homepage ── */
      const initY = [];
      for (let i = 0; i < gridPos.count; i++) initY.push(gridPos.getY(i));

      /* ── Resize ── */
      const onResize = () => {
        const W2 = window.innerWidth, H2 = window.innerHeight;
        renderer.setSize(W2, H2);
        camera.aspect = W2 / H2;
        camera.updateProjectionMatrix();
      };
      window.addEventListener("resize", onResize);

      /* ── Mouse parallax — EXACT from homepage ── */
      let mx = 0, my = 0;
      const onMouse = (e) => {
        mx = (e.clientX / window.innerWidth  - 0.5) * 0.3;
        my = (e.clientY / window.innerHeight - 0.5) * 0.2;
      };
      window.addEventListener("mousemove", onMouse);

      /* ── Animate loop — EXACT from homepage ── */
      let t2 = 0;
      let animId;
      const animate = () => {
        animId = requestAnimationFrame(animate);
        t2 += 0.012;

        // Wave grid
        for (let i = 0; i < gridPos.count; i++) {
          const x = gridPos.getX(i);
          const z = gridPos.getZ(i);
          gridPos.setY(i, initY[i] + Math.sin(x * 0.8 + t2) * 0.15 + Math.cos(z * 0.6 + t2 * 0.8) * 0.1);
        }
        gridPos.needsUpdate = true;

        // Particles float upward
        const positions = partGeo.attributes.position.array;
        for (let i = 0; i < COUNT; i++) {
          positions[i*3+1] += pSpeeds[i];
          if (positions[i*3+1] > 5) positions[i*3+1] = -5;
        }
        partGeo.attributes.position.needsUpdate = true;

        // Parallax camera
        camera.position.x += (mx - camera.position.x) * 0.04;
        camera.position.y += (-my - camera.position.y) * 0.04;

        // Orbiting light
        cyanLight.position.x = Math.sin(t2 * 0.5) * 4;
        cyanLight.position.z = Math.cos(t2 * 0.5) * 4;

        nebula.rotation.y   += 0.001;
        partMesh.rotation.y += 0.0002;

        renderer.render(scene, camera);
      };
      animate();
      animRef.current = animId;

      cleanup = () => {
        cancelAnimationFrame(animId);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("mousemove", onMouse);
        renderer.dispose();
      };
    });

    return () => cleanup();
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="ocean-bg-canvas" />
      <div className="ocean-grid-overlay" />
      <div className="ocean-scan-line" />
      <div className="ocean-orb ocean-orb-1" />
      <div className="ocean-orb ocean-orb-2" />
      <div className="ocean-orb ocean-orb-3" />
    </>
  );
}