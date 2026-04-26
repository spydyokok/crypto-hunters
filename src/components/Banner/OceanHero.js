import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { CoinList } from "../../config/api";
import { CryptoState } from "../../CryptoContext";

// ── Load Three.js from CDN ─────────────────────────────────────────
const loadThree = () =>
  new Promise((res) => {
    if (window.THREE) return res(window.THREE);
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    s.onload = () => res(window.THREE);
    document.head.appendChild(s);
  });

// ── Demo transactions ──────────────────────────────────────────────
const DEMO_TXN = [
  { id:1,  type:"BUY",  coinName:"Bitcoin",   coinSymbol:"BTC",  coinImage:"https://coin-images.coingecko.com/coins/images/1/small/bitcoin.png",    quantity:0.0023,total:9820  },
  { id:2,  type:"SELL", coinName:"Ethereum",  coinSymbol:"ETH",  coinImage:"https://coin-images.coingecko.com/coins/images/279/small/ethereum.png",  quantity:0.85,  total:6321  },
  { id:3,  type:"BUY",  coinName:"Solana",    coinSymbol:"SOL",  coinImage:"https://coin-images.coingecko.com/coins/images/4128/small/solana.png",   quantity:4.2,   total:3804  },
  { id:4,  type:"BUY",  coinName:"BNB",       coinSymbol:"BNB",  coinImage:"https://coin-images.coingecko.com/coins/images/825/small/bnb-icon2_2x.png",quantity:1.5,total:5250 },
  { id:5,  type:"SELL", coinName:"Cardano",   coinSymbol:"ADA",  coinImage:"https://coin-images.coingecko.com/coins/images/975/small/cardano.png",   quantity:820,   total:3772  },
  { id:6,  type:"BUY",  coinName:"XRP",       coinSymbol:"XRP",  coinImage:"https://coin-images.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png",quantity:1200,total:2760},
  { id:7,  type:"SELL", coinName:"Dogecoin",  coinSymbol:"DOGE", coinImage:"https://coin-images.coingecko.com/coins/images/5/small/dogecoin.png",    quantity:3400,  total:4760  },
  { id:8,  type:"BUY",  coinName:"Avalanche", coinSymbol:"AVAX", coinImage:"https://coin-images.coingecko.com/coins/images/12559/small/Avalanche_Circle_RedWhite_Trans.png",quantity:12,total:7320},
];

// ── Inject global CSS ──────────────────────────────────────────────
const injectCSS = () => {
  if (document.getElementById("ocean-hero-css")) return;
  const s = document.createElement("style");
  s.id = "ocean-hero-css";
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Rajdhani:wght@400;500;600;700&family=Space+Mono&display=swap');

    @keyframes hero-fade-up {
      from { opacity:0; transform:translateY(40px); }
      to   { opacity:1; transform:translateY(0); }
    }
    @keyframes typewriter-blink {
      0%,100% { opacity:1; }
      50%      { opacity:0; }
    }
    @keyframes ocean-float {
      0%,100% { transform:translateY(0px) rotate(0deg); }
      33%      { transform:translateY(-12px) rotate(1deg); }
      66%      { transform:translateY(-6px) rotate(-0.5deg); }
    }
    @keyframes wave-move {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes glow-cyan {
      0%,100% { box-shadow:0 0 12px rgba(0,212,255,0.3),0 0 30px rgba(0,212,255,0.1); }
      50%      { box-shadow:0 0 24px rgba(0,212,255,0.65),0 0 60px rgba(0,212,255,0.25); }
    }
    @keyframes glow-text-cyan {
      0%,100% { text-shadow:0 0 20px rgba(0,212,255,0.5); }
      50%      { text-shadow:0 0 40px rgba(0,212,255,0.9),0 0 80px rgba(0,212,255,0.4); }
    }
    @keyframes stat-count {
      from { opacity:0; transform:scale(0.7) translateY(10px); }
      to   { opacity:1; transform:scale(1) translateY(0); }
    }
    @keyframes live-dot {
      0%,100% { opacity:1; transform:scale(1); box-shadow:0 0 6px #00f5a0; }
      50%      { opacity:0.4; transform:scale(0.7); }
    }
    @keyframes txn-slide-in {
      from { opacity:0; transform:translateX(-20px); }
      to   { opacity:1; transform:translateX(0); }
    }
    @keyframes coin-orbit-1 { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    @keyframes coin-orbit-2 { from{transform:rotate(0deg)} to{transform:rotate(-360deg)} }
    @keyframes coin-counter-1 { from{transform:rotate(0deg)} to{transform:rotate(-360deg)} }
    @keyframes coin-counter-2 { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    @keyframes ring-pulse {
      0%,100% { opacity:0.2; }
      50%      { opacity:0.55; }
    }
    @keyframes shimmer-bar {
      0%   { background-position:-200% 0; }
      100% { background-position:200% 0; }
    }
    @keyframes grid-flow {
      0%   { background-position:0 0; }
      100% { background-position:50px 50px; }
    }
    @keyframes scan-line-h {
      0%   { top:-5%; }
      100% { top:105%; }
    }
    @keyframes particle-drift {
      0%   { transform:translateY(0) translateX(0); opacity:0.8; }
      50%  { opacity:0.4; }
      100% { transform:translateY(-80px) translateX(20px); opacity:0; }
    }
    @keyframes border-breathe {
      0%,100% { border-color:rgba(0,212,255,0.15); }
      50%      { border-color:rgba(0,212,255,0.5); }
    }
    @keyframes hero-gradient-shift {
      0%   { background-position:0% 50%; }
      50%  { background-position:100% 50%; }
      100% { background-position:0% 50%; }
    }

    .hero-title-word {
      display:inline-block;
      animation:hero-fade-up 0.8s cubic-bezier(.22,.68,0,1.2) both;
    }
    .hero-title-word:nth-child(1) { animation-delay:0.1s; }
    .hero-title-word:nth-child(2) { animation-delay:0.25s; }

    .stat-card-anim {
      animation:stat-count 0.6s cubic-bezier(.22,.68,0,1.2) both;
    }
    .stat-card-anim:nth-child(1){ animation-delay:0.5s; }
    .stat-card-anim:nth-child(2){ animation-delay:0.7s; }
    .stat-card-anim:nth-child(3){ animation-delay:0.9s; }
    .stat-card-anim:nth-child(4){ animation-delay:1.1s; }

    .txn-row-anim {
      animation:txn-slide-in 0.4s ease-out both;
    }

    .hero-cta-btn {
      display:inline-flex; align-items:center; gap:8px;
      padding:14px 32px;
      font-family:'Orbitron',monospace; font-weight:700; font-size:13px;
      letter-spacing:1.5px; text-transform:uppercase;
      border-radius:12px; cursor:pointer; border:none;
      transition:all 0.25s;
    }
    .hero-cta-btn:hover { transform:translateY(-2px); }
    .hero-cta-btn-primary {
      background:linear-gradient(135deg,#00d4ff,#0066ff);
      color:white;
      box-shadow:0 8px 24px rgba(0,212,255,0.35);
    }
    .hero-cta-btn-primary:hover { box-shadow:0 12px 36px rgba(0,212,255,0.55); }
    .hero-cta-btn-secondary {
      background:rgba(0,212,255,0.08);
      color:#00d4ff;
      border:1px solid rgba(0,212,255,0.3) !important;
    }
    .hero-cta-btn-secondary:hover { background:rgba(0,212,255,0.14); border-color:#00d4ff !important; }

    .feature-card {
      transition:all 0.25s;
    }
    .feature-card:hover {
      transform:translateY(-4px);
      border-color:rgba(0,212,255,0.45) !important;
      box-shadow:0 12px 40px rgba(0,100,200,0.25) !important;
    }

    .coin-price-item {
      transition:all 0.2s;
      cursor:pointer;
    }
    .coin-price-item:hover {
      background:rgba(0,212,255,0.1) !important;
      border-color:rgba(0,212,255,0.4) !important;
      transform:scale(1.02);
    }
  `;
  document.head.appendChild(s);
};

// ── Typewriter hook ────────────────────────────────────────────────
function useTypewriter(words, speed = 80, pause = 2000) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIdx((c) => c + 1);
        }
      } else {
        setDisplay(current.slice(0, charIdx - 1));
        if (charIdx === 0) {
          setDeleting(false);
          setWordIdx((w) => (w + 1) % words.length);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

// ─────────────────────────────────────────────────────────────────
export default function OceanHero() {
  const bgCanvasRef   = useRef(null);
  const globeCanvasRef = useRef(null);
  const threeRef      = useRef({});
  const { currency, symbol, transactions } = CryptoState();
  const [coins, setCoins] = useState([]);
  const [liveTxns, setLiveTxns] = useState([]);
  const typeText = useTypewriter(["Track Live Prices","Trade Smarter","Stake & Earn","Predict the Market","Rule the Ocean"], 70, 1800);

  const team = ["Abhishek Sharma", "Yatharth Singh", "Tarun Kumar"];

  useEffect(() => {
    injectCSS();
    axios.get(CoinList(currency)).then((r) => setCoins((r.data || []).slice(0, 40)));
  }, [currency]);

  // Live transaction feed
  const allTxns = transactions.length > 0 ? [...transactions, ...DEMO_TXN] : DEMO_TXN;
  useEffect(() => {
    let idx = 0;
    const push = () => {
      const tx = allTxns[idx % allTxns.length];
      idx++;
      setLiveTxns((prev) => [{ ...tx, _key: Date.now() + Math.random() }, ...prev].slice(0, 6));
    };
    push();
    const t = setInterval(push, 2500);
    return () => clearInterval(t);
  }, []);

  // ── Three.js BACKGROUND ──────────────────────────────────────────
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    let animId;

    loadThree().then((THREE) => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const scene  = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, W / H, 0.1, 1000);
      camera.position.z = 4;

      // ── Wave grid (ocean floor) ──
      const gridGeo = new THREE.PlaneGeometry(20, 20, 60, 60);
      const gridPos = gridGeo.attributes.position;
      const gridMat = new THREE.MeshBasicMaterial({ color: 0x003366, wireframe: true, transparent: true, opacity: 0.18 });
      const grid    = new THREE.Mesh(gridGeo, gridMat);
      grid.rotation.x = -Math.PI / 2.5;
      grid.position.y = -2.5;
      scene.add(grid);

      // ── Floating particles (bubbles) ──
      const partGeo  = new THREE.BufferGeometry();
      const COUNT    = 500;
      const pPos     = new Float32Array(COUNT * 3);
      const pCol     = new Float32Array(COUNT * 3);
      const pSpeeds  = new Float32Array(COUNT);
      for (let i = 0; i < COUNT; i++) {
        pPos[i*3]   = (Math.random() - 0.5) * 16;
        pPos[i*3+1] = (Math.random() - 0.5) * 10;
        pPos[i*3+2] = (Math.random() - 0.5) * 8;
        pSpeeds[i]  = 0.002 + Math.random() * 0.006;
        const isCyan = Math.random() > 0.4;
        pCol[i*3]   = isCyan ? 0   : 0;
        pCol[i*3+1] = isCyan ? 0.83: 0.4;
        pCol[i*3+2] = isCyan ? 1   : 1;
      }
      partGeo.setAttribute("position", new THREE.Float32BufferAttribute(pPos, 3));
      partGeo.setAttribute("color",    new THREE.Float32BufferAttribute(pCol, 3));
      const partMesh = new THREE.Points(partGeo, new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.75 }));
      scene.add(partMesh);

      // ── Decorative floating torus rings ──
      [[1.4, 0x00d4ff, 0.10], [2.2, 0x0066ff, 0.07], [3.0, 0x00f5a0, 0.05]].forEach(([r, color, op]) => {
        const t = new THREE.Mesh(
          new THREE.TorusGeometry(r, 0.006, 8, 80),
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op })
        );
        t.rotation.x = Math.PI / 3;
        scene.add(t);
      });

      // ── Nebula glow (big blurry sphere) ──
      const nebula = new THREE.Mesh(
        new THREE.SphereGeometry(3.5, 32, 32),
        new THREE.MeshBasicMaterial({ color: 0x002244, transparent: true, opacity: 0.22, side: THREE.BackSide })
      );
      scene.add(nebula);

      // ── Lights ──
      scene.add(new THREE.AmbientLight(0x001133, 1));
      const cyanLight = new THREE.PointLight(0x00d4ff, 2, 12);
      cyanLight.position.set(3, 2, 3);
      scene.add(cyanLight);
      const blueLight = new THREE.PointLight(0x0044ff, 1.5, 10);
      blueLight.position.set(-4, -2, -3);
      scene.add(blueLight);

      // Wave animation for grid
      const initY = [];
      for (let i = 0; i < gridPos.count; i++) initY.push(gridPos.getY(i));

      // Resize handler
      const onResize = () => {
        const W2 = window.innerWidth, H2 = window.innerHeight;
        renderer.setSize(W2, H2);
        camera.aspect = W2 / H2;
        camera.updateProjectionMatrix();
      };
      window.addEventListener("resize", onResize);

      // Mouse parallax
      let mx = 0, my = 0;
      const onMouse = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 0.3; my = (e.clientY / window.innerHeight - 0.5) * 0.2; };
      window.addEventListener("mousemove", onMouse);

      let t2 = 0;
      const animate = () => {
        animId = requestAnimationFrame(animate);
        t2 += 0.012;

        // Animate wave grid
        for (let i = 0; i < gridPos.count; i++) {
          const x = gridPos.getX(i);
          const z = gridPos.getZ(i);
          gridPos.setY(i, initY[i] + Math.sin(x * 0.8 + t2) * 0.15 + Math.cos(z * 0.6 + t2 * 0.8) * 0.1);
        }
        gridPos.needsUpdate = true;

        // Float particles upward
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

        // Rotate nebula gently
        nebula.rotation.y += 0.001;
        partMesh.rotation.y += 0.0002;

        renderer.render(scene, camera);
      };
      animate();
      threeRef.current.bg = { renderer, animId: () => cancelAnimationFrame(animId) };
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouse);
    });

    return () => {
      cancelAnimationFrame(animId);
      if (threeRef.current.bg?.renderer) threeRef.current.bg.renderer.dispose();
    };
  }, []);

  // ── Three.js GLOBE ───────────────────────────────────────────────
  useEffect(() => {
    const canvas = globeCanvasRef.current;
    if (!canvas) return;
    let animId, dotTimer;

    loadThree().then((THREE) => {
      const W = 460, H = 460;
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const scene  = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.z = 2.8;

      // Globe sphere
      const globe = new THREE.Mesh(
        new THREE.SphereGeometry(1, 64, 64),
        new THREE.MeshPhongMaterial({ color: 0x020917, emissive: 0x001133, transparent: true, opacity: 0.97 })
      );
      scene.add(globe);

      // Wireframe overlay
      const wire = new THREE.Mesh(
        new THREE.SphereGeometry(1.002, 36, 36),
        new THREE.MeshBasicMaterial({ color: 0x00d4ff, wireframe: true, transparent: true, opacity: 0.06 })
      );
      scene.add(wire);

      // Atmosphere glow shell
      const atmo = new THREE.Mesh(
        new THREE.SphereGeometry(1.08, 32, 32),
        new THREE.MeshBasicMaterial({ color: 0x0044ff, transparent: true, opacity: 0.08, side: THREE.BackSide })
      );
      scene.add(atmo);

      // Orbit rings
      [[1.22, 0x00d4ff, 0.004, 0.4], [1.32, 0x00f5a0, 0.003, 0.25], [1.44, 0x0066ff, 0.003, 0.2]].forEach(([r, c, tube, op]) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(r, tube, 8, 120),
          new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op })
        );
        ring.rotation.x = Math.PI / 2;
        scene.add(ring);
      });

      // Tilted ring
      const tiltRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.18, 0.003, 8, 120),
        new THREE.MeshBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.2 })
      );
      tiltRing.rotation.x = Math.PI / 5;
      tiltRing.rotation.z = Math.PI / 6;
      scene.add(tiltRing);

      // Transaction dots group
      const dotGroup = new THREE.Group();
      scene.add(dotGroup);

      const addDot = (type) => {
        const lat = (Math.random() - 0.5) * Math.PI;
        const lon = Math.random() * Math.PI * 2;
        const r   = 1.018;
        const x   = r * Math.cos(lat) * Math.cos(lon);
        const y   = r * Math.sin(lat);
        const z   = r * Math.cos(lat) * Math.sin(lon);
        const color = type === "BUY" ? 0x00f5a0 : 0xff4d6d;

        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.016, 8, 8),
          new THREE.MeshBasicMaterial({ color })
        );
        dot.position.set(x, y, z);
        dotGroup.add(dot);

        // Ripple ring
        const ripple = new THREE.Mesh(
          new THREE.RingGeometry(0.022, 0.034, 16),
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
        );
        ripple.position.set(x, y, z);
        ripple.lookAt(0, 0, 0);
        dotGroup.add(ripple);

        setTimeout(() => {
          dotGroup.remove(dot);
          dotGroup.remove(ripple);
        }, 5000);
      };

      for (let i = 0; i < 18; i++) addDot(Math.random() > 0.5 ? "BUY" : "SELL");
      dotTimer = setInterval(() => addDot(Math.random() > 0.45 ? "BUY" : "SELL"), 1600);

      // Lights
      scene.add(new THREE.AmbientLight(0xffffff, 0.3));
      const cL = new THREE.PointLight(0x00d4ff, 2, 10); cL.position.set(3, 2, 3); scene.add(cL);
      const bL = new THREE.PointLight(0x0044ff, 1.2, 8); bL.position.set(-3, -1, -3); scene.add(bL);
      const gL = new THREE.PointLight(0x00f5a0, 0.8, 6); gL.position.set(0, 3, 2); scene.add(gL);

      // Stars
      const starVerts = [];
      for (let i = 0; i < 600; i++) {
        starVerts.push((Math.random()-0.5)*20, (Math.random()-0.5)*20, (Math.random()-0.5)*20);
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starVerts, 3));
      scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x88ccff, size: 0.035, transparent: true, opacity: 0.5 })));

      // Drag
      let isDrag = false, pvX = 0, pvY = 0, vX = 0, vY = 0;
      canvas.addEventListener("mousedown", (e) => { isDrag = true; pvX = e.clientX; pvY = e.clientY; });
      window.addEventListener("mouseup", () => { isDrag = false; });
      canvas.addEventListener("mousemove", (e) => {
        if (!isDrag) return;
        vX = (e.clientX - pvX) * 0.007;
        vY = (e.clientY - pvY) * 0.007;
        pvX = e.clientX; pvY = e.clientY;
      });

      let t3 = 0;
      const animate = () => {
        animId = requestAnimationFrame(animate);
        t3 += 0.01;

        if (isDrag) {
          [globe, wire, atmo, dotGroup].forEach((o) => { o.rotation.y += vX; o.rotation.x += vY; });
          vX *= 0.88; vY *= 0.88;
        } else {
          globe.rotation.y    += 0.0022;
          wire.rotation.y     += 0.0022;
          atmo.rotation.y     += 0.0015;
          dotGroup.rotation.y += 0.0022;
          tiltRing.rotation.z += 0.004;
        }
        cL.position.x = Math.sin(t3 * 0.6) * 3.5;
        cL.position.z = Math.cos(t3 * 0.6) * 3.5;
        gL.position.x = Math.cos(t3 * 0.4) * 2;
        gL.position.z = Math.sin(t3 * 0.4) * 2;

        renderer.render(scene, camera);
      };
      animate();
      threeRef.current.globe = { renderer, dotTimer };
    });

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(dotTimer);
      if (threeRef.current.globe?.renderer) threeRef.current.globe.renderer.dispose();
    };
  }, []);

  const top5 = coins.slice(0, 5);
  const totalVol = coins.reduce((a, c) => a + (c.total_volume || 0), 0);

  return (
    <div style={{ position: "relative", overflow: "hidden", background: "#020917" }}>

      {/* ── Full-screen Three.js Background ──────────────────────── */}
      <canvas ref={bgCanvasRef} style={{
        position: "absolute",
        top: 0, left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }} />

      {/* ── Scan line ─────────────────────────────────────────────── */}
      <div style={{
        position: "absolute", left: 0, right: 0,
        height: "3%",
        background: "linear-gradient(180deg, transparent, rgba(0,212,255,0.025), transparent)",
        animation: "scan-line-h 6s linear infinite",
        pointerEvents: "none", zIndex: 1,
      }} />

      {/* ── Grid overlay ──────────────────────────────────────────── */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(rgba(0,212,255,0.028) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,212,255,0.028) 1px, transparent 1px)
        `,
        backgroundSize: "50px 50px",
        animation: "grid-flow 8s linear infinite",
        pointerEvents: "none", zIndex: 1,
      }} />

      {/* ════════════════════════════════════════════════════════════
          HERO SECTION
      ════════════════════════════════════════════════════════════ */}
      <div style={{
        position: "relative", zIndex: 2,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px 0 40px",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px", width: "100%" }}>

          {/* Hero layout: text left, globe right */}
          <div style={{ display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap" }}>

            {/* ── LEFT: Hero Text ─────────────────────────────────── */}
            <div style={{ flex: "1 1 400px", minWidth: 300 }}>

              {/* Badge */}
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(0,212,255,0.08)",
                border: "1px solid rgba(0,212,255,0.25)",
                borderRadius: 20, padding: "6px 16px",
                marginBottom: 28,
                animation: "hero-fade-up 0.6s ease-out 0.1s both",
              }}>
                <div style={{ width:7, height:7, borderRadius:"50%", background:"#00f5a0", boxShadow:"0 0 8px #00f5a0", animation:"live-dot 1.5s ease-in-out infinite" }} />
                <span style={{ fontFamily:"'Rajdhani',sans-serif", fontWeight:700, fontSize:11, letterSpacing:"2px", color:"#00d4ff", textTransform:"uppercase" }}>
                  Live Crypto Intelligence
                </span>
              </div>

              {/* Main title */}
              <div style={{ marginBottom: 12, lineHeight: 1.05 }}>
                <div style={{ fontFamily:"'Orbitron',monospace", fontWeight:900, fontSize:"clamp(38px,5vw,68px)", color:"white", letterSpacing:"-0.5px" }}>
                  <span className="hero-title-word">CRYPTO</span>{" "}
                  <span className="hero-title-word" style={{
                    background: "linear-gradient(135deg, #00d4ff, #0066ff)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    animation: "hero-fade-up 0.8s cubic-bezier(.22,.68,0,1.2) 0.25s both, glow-text-cyan 3s ease-in-out infinite",
                  }}>HUNTER</span>
                </div>
              </div>

              {/* Typewriter */}
              <div style={{
                fontFamily: "'Space Mono',monospace",
                fontSize: "clamp(14px,2vw,22px)",
                color: "#00d4ff",
                marginBottom: 20,
                minHeight: 36,
                animation: "hero-fade-up 0.6s ease 0.4s both",
              }}>
                {typeText}
                <span style={{ animation:"typewriter-blink 0.8s step-end infinite", color:"#00f5a0" }}>▮</span>
              </div>

              {/* Subtitle */}
              <div style={{
                fontFamily: "'Rajdhani',sans-serif",
                fontSize: 16,
                color: "rgba(180,220,255,0.55)",
                lineHeight: 1.7,
                marginBottom: 36,
                maxWidth: 480,
                animation: "hero-fade-up 0.6s ease 0.55s both",
              }}>
                Track 250+ live coins, simulate trades, stake assets, compare charts and get AI-powered insights — all in one deep ocean dashboard.
              </div>

              {/* CTA buttons */}
              <div style={{
                display: "flex", gap: 14, flexWrap: "wrap",
                animation: "hero-fade-up 0.6s ease 0.7s both",
              }}>
                <button className="hero-cta-btn hero-cta-btn-primary" onClick={() => window.scrollTo({ top: window.innerHeight, behavior:"smooth" })}>
                  ◈ Explore Markets
                </button>
                <button className="hero-cta-btn hero-cta-btn-secondary" onClick={() => window.location.href = "/portfolio"}>
                  ◆ My Portfolio
                </button>
              </div>

              {/* Team credits */}
              <div style={{
                marginTop: 36,
                animation: "hero-fade-up 0.6s ease 0.9s both",
                display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap",
              }}>
                <span style={{ fontFamily:"'Rajdhani',sans-serif", fontSize:10, color:"rgba(0,212,255,0.3)", textTransform:"uppercase", letterSpacing:"2px" }}>Built by</span>
                {team.map((name, i) => (
                  <React.Fragment key={name}>
                    <span style={{ fontFamily:"'Rajdhani',sans-serif", fontWeight:600, fontSize:12, color:"rgba(180,220,255,0.55)", letterSpacing:"0.5px" }}>{name}</span>
                    {i < team.length - 1 && <span style={{ color:"#00d4ff", fontSize:8, opacity:0.5 }}>✦</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* ── RIGHT: Globe ───────────────────────────────────── */}
            <div style={{
              flex: "0 0 auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              animation: "ocean-float 5s ease-in-out infinite, hero-fade-up 1s ease 0.3s both",
              position: "relative",
            }}>
              {/* Glow behind globe */}
              <div style={{
                position: "absolute",
                width: 460, height: 460,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(0,100,255,0.18) 0%, transparent 70%)",
                pointerEvents: "none",
              }} />
              <canvas ref={globeCanvasRef} style={{
                width: 460, height: 460,
                borderRadius: "50%",
                cursor: "grab",
                position: "relative", zIndex: 1,
              }} width={920} height={920} />
              {/* Globe legend */}
              <div style={{ display:"flex", gap:16, marginTop:12 }}>
                {[["#00f5a0","BUY"], ["#ff4d6d","SELL"]].map(([c,l]) => (
                  <div key={l} style={{ display:"flex", alignItems:"center", gap:5 }}>
                    <div style={{ width:7, height:7, borderRadius:"50%", background:c, boxShadow:`0 0 6px ${c}` }} />
                    <span style={{ fontFamily:"'Rajdhani',sans-serif", fontSize:11, color:"rgba(180,220,255,0.35)", textTransform:"uppercase", letterSpacing:"1px" }}>{l}</span>
                  </div>
                ))}
                <span style={{ fontFamily:"'Rajdhani',sans-serif", fontSize:10, color:"rgba(180,220,255,0.2)", letterSpacing:"1px" }}>· drag to rotate</span>
              </div>
            </div>
          </div>

          {/* ── STAT CARDS ─────────────────────────────────────────── */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:16, marginTop:56 }}>
            {[
              { label:"Live Coins",    value: coins.length || "250+", icon:"◉", color:"#00d4ff" },
              { label:"24h Volume",    value: totalVol > 0 ? `${symbol}${(totalVol/1e9).toFixed(1)}B` : "—", icon:"◆", color:"#00f5a0" },
              { label:"Transactions",  value: allTxns.length, icon:"⟺", color:"#0088ff" },
              { label:"Live Updates",  value: "Real-time", icon:"◈", color:"#ffd60a" },
            ].map((s) => (
              <div key={s.label} className="stat-card-anim" style={{
                background: "rgba(10,31,61,0.7)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(0,212,255,0.15)",
                borderRadius: 16,
                padding: "20px 22px",
                animation: "border-breathe 4s ease-in-out infinite",
              }}>
                <div style={{ fontSize:20, color:s.color, marginBottom:8 }}>{s.icon}</div>
                <div style={{ fontFamily:"'Orbitron',monospace", fontWeight:700, fontSize:22, color:s.color, marginBottom:4 }}>
                  {s.value}
                </div>
                <div style={{ fontFamily:"'Rajdhani',sans-serif", fontSize:11, color:"rgba(180,220,255,0.4)", textTransform:"uppercase", letterSpacing:"1px" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════
          TOP COINS STRIP
      ════════════════════════════════════════════════════════════ */}
      <div style={{ position:"relative", zIndex:2, padding:"0 0 10px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 40px" }}>
          <div style={{ fontFamily:"'Orbitron',monospace", fontSize:11, color:"rgba(0,212,255,0.5)", letterSpacing:"3px", textTransform:"uppercase", marginBottom:16 }}>◈ Top Coins Live</div>
          <div style={{ display:"flex", gap:10, overflowX:"auto", paddingBottom:8 }}>
            {top5.map((coin) => {
              const profit = (coin.price_change_percentage_24h || 0) >= 0;
              return (
                <div key={coin.id} className="coin-price-item" style={{
                  background: "rgba(10,31,61,0.75)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(0,212,255,0.12)",
                  borderRadius: 14,
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  flexShrink: 0,
                  minWidth: 180,
                }} onClick={() => window.location.href = `/coins/${coin.id}`}>
                  <img src={coin.image} alt={coin.name} style={{ width:32,height:32,borderRadius:"50%",border:`1.5px solid ${profit?"rgba(0,245,160,0.4)":"rgba(255,77,109,0.4)"}`  }} onError={(e)=>e.target.style.display="none"} />
                  <div>
                    <div style={{ fontFamily:"'Rajdhani',sans-serif", fontWeight:700, fontSize:14, color:"white" }}>{coin.symbol?.toUpperCase()}</div>
                    <div style={{ fontFamily:"'Space Mono',monospace", fontSize:11, color:"#00d4ff" }}>{symbol}{coin.current_price?.toLocaleString(undefined,{maximumFractionDigits:2})}</div>
                  </div>
                  <div style={{ marginLeft:"auto", fontFamily:"'Rajdhani',sans-serif", fontWeight:700, fontSize:13, color:profit?"#00f5a0":"#ff4d6d" }}>
                    {profit?"+":""}{(coin.price_change_percentage_24h||0).toFixed(2)}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════
          LIVE TRANSACTION FEED + FEATURES
      ════════════════════════════════════════════════════════════ */}
      <div style={{ position:"relative", zIndex:2, padding:"40px 0 60px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 40px" }}>
          <div style={{ display:"flex", gap:24, flexWrap:"wrap" }}>

            {/* Live feed */}
            <div style={{ flex:"1 1 320px" }}>
              <div style={{ fontFamily:"'Orbitron',monospace", fontSize:11, color:"rgba(0,212,255,0.5)", letterSpacing:"3px", textTransform:"uppercase", marginBottom:16 }}>
                ⟡ Live Transaction Feed
              </div>
              <div style={{
                background: "rgba(7,20,40,0.8)",
                backdropFilter: "blur(14px)",
                border: "1px solid rgba(0,212,255,0.12)",
                borderRadius: 20,
                overflow: "hidden",
              }}>
                <div style={{ padding:"12px 18px", borderBottom:"1px solid rgba(0,212,255,0.08)", display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ width:6,height:6,borderRadius:"50%",background:"#00f5a0",boxShadow:"0 0 8px #00f5a0",animation:"live-dot 1.2s ease-in-out infinite" }} />
                  <span style={{ fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:11,color:"rgba(180,220,255,0.45)",letterSpacing:"2px",textTransform:"uppercase" }}>Network Activity</span>
                </div>
                {liveTxns.map((tx, i) => (
                  <div key={tx._key} className="txn-row-anim" style={{
                    display:"flex", alignItems:"center", gap:10,
                    padding:"12px 18px",
                    borderBottom: i < liveTxns.length-1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                    background: i===0 ? `rgba(${tx.type==="BUY"?"0,245,160":"255,77,109"},0.04)` : "transparent",
                    animationDelay: `${i*0.05}s`,
                  }}>
                    {tx.coinImage && <img src={tx.coinImage} alt="" style={{ width:28,height:28,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.1)",flexShrink:0 }} onError={(e)=>e.target.style.display="none"} />}
                    <span style={{ fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:9,letterSpacing:"0.8px",textTransform:"uppercase",padding:"2px 7px",borderRadius:4,flexShrink:0,
                      background:tx.type==="BUY"?"rgba(0,245,160,0.12)":"rgba(255,77,109,0.12)",
                      color:tx.type==="BUY"?"#00f5a0":"#ff4d6d",
                      border:`1px solid ${tx.type==="BUY"?"rgba(0,245,160,0.3)":"rgba(255,77,109,0.3)"}`,
                    }}>{tx.type}</span>
                    <div style={{ flex:1,minWidth:0 }}>
                      <div style={{ fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:13,color:"white" }}>{tx.coinSymbol?.toUpperCase()}</div>
                      <div style={{ fontSize:11,color:"rgba(180,220,255,0.35)" }}>{(tx.quantity??0).toFixed(4)} coins</div>
                    </div>
                    <div style={{ textAlign:"right",flexShrink:0 }}>
                      <div style={{ fontFamily:"'Orbitron',monospace",fontSize:11,fontWeight:600,color:tx.type==="BUY"?"#00f5a0":"#ff4d6d" }}>
                        {symbol}{(tx.total??0).toLocaleString(undefined,{maximumFractionDigits:0})}
                      </div>
                      {i===0 && <div style={{ fontSize:9,color:"#00d4ff",fontFamily:"'Rajdhani',sans-serif",letterSpacing:"1px" }}>just now</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Feature cards */}
            <div style={{ flex:"1 1 320px" }}>
              <div style={{ fontFamily:"'Orbitron',monospace",fontSize:11,color:"rgba(0,212,255,0.5)",letterSpacing:"3px",textTransform:"uppercase",marginBottom:16 }}>◈ Features</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                {[
                  { icon:"💎", label:"Staking",    desc:"Earn passive APY",    path:"/staking",      color:"#627eea" },
                  { icon:"🏆", label:"Leaderboard",desc:"Top performers",      path:"/leaderboard",  color:"#ffd60a" },
                  { icon:"🔮", label:"AI Predict", desc:"Market signals",      path:"/predict",      color:"#00d4ff" },
                  { icon:"💱", label:"Converter",  desc:"Real-time swap",      path:"/converter",    color:"#00f5a0" },
                  { icon:"🎮", label:"Challenges", desc:"Earn XP rewards",     path:"/challenges",   color:"#ff4d6d" },
                  { icon:"📊", label:"Compare",    desc:"Side-by-side charts", path:"/compare",      color:"#ff8c00" },
                ].map((f) => (
                  <div key={f.label} className="feature-card" style={{
                    background:"rgba(10,31,61,0.75)",
                    backdropFilter:"blur(10px)",
                    border:"1px solid rgba(0,212,255,0.1)",
                    borderRadius:16,
                    padding:"18px 16px",
                    cursor:"pointer",
                    boxShadow:"0 4px 20px rgba(0,0,0,0.2)",
                  }} onClick={() => window.location.href = f.path}>
                    <div style={{ fontSize:28,marginBottom:10 }}>{f.icon}</div>
                    <div style={{ fontFamily:"'Orbitron',monospace",fontWeight:700,fontSize:13,color:"white",marginBottom:4 }}>{f.label}</div>
                    <div style={{ fontFamily:"'Rajdhani',sans-serif",fontSize:12,color:"rgba(180,220,255,0.4)" }}>{f.desc}</div>
                    <div style={{ marginTop:10,width:24,height:2,borderRadius:1,background:f.color,boxShadow:`0 0 6px ${f.color}` }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}