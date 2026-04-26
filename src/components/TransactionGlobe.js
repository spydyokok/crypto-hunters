import React, { useEffect, useRef, useState } from "react";
import { CryptoState } from "../CryptoContext";

// ── Inject Three.js from CDN ──────────────────────────────────────
const loadThreeJS = () =>
  new Promise((resolve) => {
    if (window.THREE) return resolve(window.THREE);
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    script.onload = () => resolve(window.THREE);
    document.head.appendChild(script);
  });

const DEMO_TXN = [
  { id: 1,  type: "BUY",  coinName: "Bitcoin",   coinSymbol: "BTC",  coinImage: "https://coin-images.coingecko.com/coins/images/1/small/bitcoin.png",    quantity: 0.0023, total: 9820,  price: 4270434 },
  { id: 2,  type: "SELL", coinName: "Ethereum",   coinSymbol: "ETH",  coinImage: "https://coin-images.coingecko.com/coins/images/279/small/ethereum.png",   quantity: 0.85,   total: 6321,  price: 743647  },
  { id: 3,  type: "BUY",  coinName: "Solana",     coinSymbol: "SOL",  coinImage: "https://coin-images.coingecko.com/coins/images/4128/small/solana.png",    quantity: 4.2,    total: 3804,  price: 14000   },
  { id: 4,  type: "BUY",  coinName: "BNB",        coinSymbol: "BNB",  coinImage: "https://coin-images.coingecko.com/coins/images/825/small/bnb-icon2_2x.png", quantity: 1.5,  total: 5250,  price: 52000   },
  { id: 5,  type: "SELL", coinName: "Cardano",    coinSymbol: "ADA",  coinImage: "https://coin-images.coingecko.com/coins/images/975/small/cardano.png",     quantity: 820,   total: 3772,  price: 46      },
  { id: 6,  type: "BUY",  coinName: "XRP",        coinSymbol: "XRP",  coinImage: "https://coin-images.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png", quantity: 1200, total: 2760, price: 23 },
  { id: 7,  type: "SELL", coinName: "Dogecoin",   coinSymbol: "DOGE", coinImage: "https://coin-images.coingecko.com/coins/images/5/small/dogecoin.png",      quantity: 3400,  total: 4760,  price: 14      },
  { id: 8,  type: "BUY",  coinName: "Avalanche",  coinSymbol: "AVAX", coinImage: "https://coin-images.coingecko.com/coins/images/12559/small/Avalanche_Circle_RedWhite_Trans.png", quantity: 12, total: 7320, price: 3050 },
  { id: 9,  type: "BUY",  coinName: "Polkadot",   coinSymbol: "DOT",  coinImage: "https://coin-images.coingecko.com/coins/images/12171/small/polkadot.png",  quantity: 45,    total: 2925,  price: 650     },
  { id: 10, type: "SELL", coinName: "Chainlink",  coinSymbol: "LINK", coinImage: "https://coin-images.coingecko.com/coins/images/877/small/chainlink-new-logo.png", quantity: 28, total: 3640, price: 1300 },
  { id: 11, type: "BUY",  coinName: "Litecoin",   coinSymbol: "LTC",  coinImage: "https://coin-images.coingecko.com/coins/images/2/small/litecoin.png",       quantity: 2.1,   total: 8610,  price: 41000   },
  { id: 12, type: "SELL", coinName: "Shiba Inu",  coinSymbol: "SHIB", coinImage: "https://coin-images.coingecko.com/coins/images/11939/small/shiba.png",       quantity: 5000000, total: 1150, price: 0.023 },
];

const injectGlobalCSS = () => {
  if (document.getElementById("txn-globe-css")) return;
  const s = document.createElement("style");
  s.id = "txn-globe-css";
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700&family=Rajdhani:wght@500;600;700&display=swap');

    @keyframes txn-float-in {
      0%   { opacity: 0; transform: translateY(20px) scale(0.9); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes txn-float-out {
      0%   { opacity: 1; transform: translateY(0) scale(1); }
      100% { opacity: 0; transform: translateY(-20px) scale(0.9); }
    }
    @keyframes txn-glow-buy {
      0%,100% { box-shadow: 0 0 10px rgba(0,210,150,0.2), 0 4px 24px rgba(0,0,0,0.4); }
      50%      { box-shadow: 0 0 22px rgba(0,210,150,0.45), 0 4px 32px rgba(0,0,0,0.5); }
    }
    @keyframes txn-glow-sell {
      0%,100% { box-shadow: 0 0 10px rgba(255,77,109,0.2), 0 4px 24px rgba(0,0,0,0.4); }
      50%      { box-shadow: 0 0 22px rgba(255,77,109,0.45), 0 4px 32px rgba(0,0,0,0.5); }
    }
    @keyframes spin-globe {
      from { transform: rotateY(0deg); }
      to   { transform: rotateY(360deg); }
    }
    @keyframes counter-up {
      from { opacity: 0; transform: translateY(8px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes stat-glow {
      0%,100% { border-color: rgba(238,188,29,0.1); }
      50%      { border-color: rgba(238,188,29,0.35); }
    }

    .txn-card {
      animation: txn-float-in 0.5s cubic-bezier(.22,.68,0,1.2) forwards;
    }
    .txn-card-exit {
      animation: txn-float-out 0.4s ease-in forwards;
    }
    .txn-card-buy  { animation: txn-glow-buy  3s ease-in-out infinite; }
    .txn-card-sell { animation: txn-glow-sell 3s ease-in-out infinite; }
  `;
  document.head.appendChild(s);
};

export default function TransactionGlobe() {
  const canvasRef = useRef(null);
  const threeRef  = useRef({});
  const { transactions, symbol } = CryptoState();
  const [liveTxns, setLiveTxns] = useState([]);
  const [stats, setStats] = useState({ total: 0, volume: 0, buys: 0, sells: 0 });
  const txnQueueRef = useRef([]);
  const idxRef = useRef(0);

  const allTxns = transactions.length > 0
    ? [...transactions, ...DEMO_TXN]
    : DEMO_TXN;

  // ── Compute stats ────────────────────────────────────────────────
  useEffect(() => {
    const vol   = allTxns.reduce((a, t) => a + (t.total || 0), 0);
    const buys  = allTxns.filter(t => t.type === "BUY").length;
    const sells = allTxns.filter(t => t.type === "SELL").length;
    setStats({ total: allTxns.length, volume: vol, buys, sells });
  }, [transactions]);

  // ── Live feed loop ───────────────────────────────────────────────
  useEffect(() => {
    injectGlobalCSS();
    txnQueueRef.current = [...allTxns];

    const push = () => {
      const tx = txnQueueRef.current[idxRef.current % txnQueueRef.current.length];
      idxRef.current++;
      setLiveTxns(prev => {
        const next = [{ ...tx, _key: Date.now() }, ...prev].slice(0, 5);
        return next;
      });
    };

    push();
    const interval = setInterval(push, 2800);
    return () => clearInterval(interval);
  }, []);

  // ── Three.js Globe ───────────────────────────────────────────────
  useEffect(() => {
    let animId;
    const canvas = canvasRef.current;
    if (!canvas) return;

    loadThreeJS().then((THREE) => {
      const W = canvas.clientWidth  || 420;
      const H = canvas.clientHeight || 420;

      // Scene
      const scene    = new THREE.Scene();
      const camera   = new THREE.PerspectiveCamera(45, W / H, 0.1, 1000);
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      camera.position.z = 2.8;

      // Globe
      const geo      = new THREE.SphereGeometry(1, 64, 64);
      const mat      = new THREE.MeshPhongMaterial({
        color: 0x0a0a18,
        emissive: 0x050510,
        wireframe: false,
        transparent: true,
        opacity: 0.95,
      });
      const globe = new THREE.Mesh(geo, mat);
      scene.add(globe);

      // Wireframe overlay
      const wireMat  = new THREE.MeshBasicMaterial({
        color: 0xEEBC1D,
        wireframe: true,
        transparent: true,
        opacity: 0.07,
      });
      const wire = new THREE.Mesh(new THREE.SphereGeometry(1.001, 32, 32), wireMat);
      scene.add(wire);

      // Outer glow ring
      const ringGeo = new THREE.TorusGeometry(1.18, 0.004, 8, 120);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xEEBC1D, transparent: true, opacity: 0.35 });
      const ring1   = new THREE.Mesh(ringGeo, ringMat);
      ring1.rotation.x = Math.PI / 2;
      scene.add(ring1);

      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(1.12, 0.002, 8, 120),
        new THREE.MeshBasicMaterial({ color: 0x00d296, transparent: true, opacity: 0.2 })
      );
      ring2.rotation.x = Math.PI / 4;
      scene.add(ring2);

      // Transaction dots on globe surface
      const dotGroup = new THREE.Group();
      scene.add(dotGroup);

      const addDot = (type) => {
        const lat  = (Math.random() - 0.5) * Math.PI;
        const lon  = Math.random() * Math.PI * 2;
        const r    = 1.015;
        const x    = r * Math.cos(lat) * Math.cos(lon);
        const y    = r * Math.sin(lat);
        const z    = r * Math.cos(lat) * Math.sin(lon);

        const color = type === "BUY" ? 0x00d296 : 0xff4d6d;
        const dot   = new THREE.Mesh(
          new THREE.SphereGeometry(0.018, 8, 8),
          new THREE.MeshBasicMaterial({ color })
        );
        dot.position.set(x, y, z);
        dotGroup.add(dot);

        // Pulse ring
        const pulse = new THREE.Mesh(
          new THREE.RingGeometry(0.025, 0.038, 16),
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.6, side: THREE.DoubleSide })
        );
        pulse.position.set(x, y, z);
        pulse.lookAt(0, 0, 0);
        dotGroup.add(pulse);

        // Auto-remove after 6s
        setTimeout(() => {
          dotGroup.remove(dot);
          dotGroup.remove(pulse);
        }, 6000);
      };

      // Seed initial dots
      for (let i = 0; i < 14; i++) {
        addDot(Math.random() > 0.5 ? "BUY" : "SELL");
      }

      // Add new dots periodically
      const dotTimer = setInterval(() => {
        addDot(Math.random() > 0.45 ? "BUY" : "SELL");
      }, 1800);

      // Lights
      scene.add(new THREE.AmbientLight(0xffffff, 0.3));
      const gold = new THREE.PointLight(0xEEBC1D, 1.5, 8);
      gold.position.set(3, 2, 3);
      scene.add(gold);
      const cyan = new THREE.PointLight(0x00d296, 0.8, 8);
      cyan.position.set(-3, -1, -2);
      scene.add(cyan);

      // Stars
      const starGeo  = new THREE.BufferGeometry();
      const starVerts = [];
      for (let i = 0; i < 800; i++) {
        starVerts.push(
          (Math.random() - 0.5) * 30,
          (Math.random() - 0.5) * 30,
          (Math.random() - 0.5) * 30
        );
      }
      starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starVerts, 3));
      scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.04, transparent: true, opacity: 0.6 })));

      // Mouse drag
      let isDragging = false, prevX = 0, prevY = 0;
      let velX = 0, velY = 0;

      canvas.addEventListener("mousedown", (e) => { isDragging = true; prevX = e.clientX; prevY = e.clientY; });
      window.addEventListener("mouseup",   ()  => { isDragging = false; });
      canvas.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        velX = (e.clientX - prevX) * 0.008;
        velY = (e.clientY - prevY) * 0.008;
        prevX = e.clientX; prevY = e.clientY;
      });

      // Animate
      const animate = () => {
        animId = requestAnimationFrame(animate);

        if (isDragging) {
          globe.rotation.y += velX;
          globe.rotation.x += velY;
          wire.rotation.y  += velX;
          wire.rotation.x  += velY;
          dotGroup.rotation.y += velX;
          dotGroup.rotation.x += velY;
          velX *= 0.85; velY *= 0.85;
        } else {
          globe.rotation.y    += 0.0018;
          wire.rotation.y     += 0.0018;
          dotGroup.rotation.y += 0.0018;
          ring1.rotation.z    += 0.003;
          ring2.rotation.z    -= 0.002;
        }

        gold.position.x = Math.sin(Date.now() * 0.0006) * 3;
        gold.position.z = Math.cos(Date.now() * 0.0006) * 3;

        renderer.render(scene, camera);
      };
      animate();

      threeRef.current = { renderer, dotTimer };
    });

    return () => {
      cancelAnimationFrame(animId);
      if (threeRef.current.dotTimer) clearInterval(threeRef.current.dotTimer);
      if (threeRef.current.renderer) threeRef.current.renderer.dispose();
    };
  }, []);

  return (
    <div style={{
      background: "linear-gradient(180deg, #08080f 0%, #0d0d1a 100%)",
      padding: "40px 0 20px",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(rgba(238,188,29,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(238,188,29,0.03) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>

        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: 11,
            letterSpacing: "4px",
            color: "#EEBC1D",
            textTransform: "uppercase",
            marginBottom: 10,
            opacity: 0.7,
          }}>
            ◈ Live Network
          </div>
          <div style={{
            fontFamily: "'Orbitron', monospace",
            fontWeight: 700,
            fontSize: 26,
            color: "white",
            letterSpacing: "1px",
          }}>
            Global Transaction Feed
          </div>
        </div>

        {/* Main layout: Globe + Feed */}
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>

          {/* Globe */}
          <div style={{
            flex: "0 0 380px",
            minWidth: 280,
            position: "relative",
          }}>
            <canvas
              ref={canvasRef}
              style={{
                width: "100%",
                height: 380,
                borderRadius: 20,
                display: "block",
                cursor: "grab",
              }}
              width={760}
              height={760}
            />
            <div style={{
              position: "absolute",
              bottom: 14,
              left: "50%",
              transform: "translateX(-50%)",
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: 10,
              color: "rgba(255,255,255,0.2)",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}>
              drag to rotate
            </div>

            {/* Legend */}
            <div style={{
              position: "absolute",
              top: 14,
              left: 14,
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}>
              {[["#00d296", "Buy"], ["#ff4d6d", "Sell"]].map(([color, label]) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: "50%",
                    background: color,
                    boxShadow: `0 0 6px ${color}`,
                  }} />
                  <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "1px" }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side: Stats + Live Feed */}
          <div style={{ flex: 1, minWidth: 280, display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { label: "Total TXNs",  value: stats.total,                   suffix: "",   color: "#EEBC1D" },
                { label: "Volume",      value: `${symbol}${(stats.volume / 1000).toFixed(1)}K`, suffix: "", color: "#fff" },
                { label: "Buys",        value: stats.buys,                    suffix: "",   color: "#00d296" },
                { label: "Sells",       value: stats.sells,                   suffix: "",   color: "#ff4d6d" },
              ].map((s) => (
                <div key={s.label} style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(238,188,29,0.1)",
                  borderRadius: 12,
                  padding: "12px 16px",
                  animation: "stat-glow 4s ease-in-out infinite",
                }}>
                  <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 4 }}>
                    {s.label}
                  </div>
                  <div style={{ fontFamily: "'Orbitron', monospace", fontSize: 20, fontWeight: 700, color: s.color }}>
                    {s.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Live transaction feed */}
            <div style={{
              background: "rgba(0,0,0,0.3)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 16,
              overflow: "hidden",
            }}>
              <div style={{
                padding: "10px 16px",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}>
                <div style={{
                  width: 7, height: 7, borderRadius: "50%",
                  background: "#00d296",
                  boxShadow: "0 0 8px #00d296",
                  animation: "stat-glow 1.5s ease-in-out infinite",
                }} />
                <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: "2px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>
                  Live Feed
                </span>
              </div>

              <div style={{ padding: "8px 0" }}>
                {liveTxns.map((tx, i) => (
                  <div
                    key={tx._key}
                    className={`txn-card txn-card-${tx.type === "BUY" ? "buy" : "sell"}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "10px 16px",
                      borderBottom: i < liveTxns.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                      background: i === 0 ? `rgba(${tx.type === "BUY" ? "0,210,150" : "255,77,109"},0.04)` : "transparent",
                      transition: "background 0.4s",
                    }}
                  >
                    {/* Coin image */}
                    {tx.coinImage && (
                      <img
                        src={tx.coinImage}
                        alt={tx.coinSymbol}
                        style={{ width: 28, height: 28, borderRadius: "50%", flexShrink: 0, border: "1px solid rgba(255,255,255,0.1)" }}
                        onError={(e) => { e.target.style.display = "none"; }}
                      />
                    )}

                    {/* Badge */}
                    <span style={{
                      fontFamily: "'Rajdhani', sans-serif",
                      fontWeight: 700,
                      fontSize: 9,
                      letterSpacing: "0.8px",
                      textTransform: "uppercase",
                      padding: "2px 7px",
                      borderRadius: 4,
                      flexShrink: 0,
                      background: tx.type === "BUY" ? "rgba(0,210,150,0.15)" : "rgba(255,77,109,0.15)",
                      color: tx.type === "BUY" ? "#00d296" : "#ff4d6d",
                      border: `1px solid ${tx.type === "BUY" ? "rgba(0,210,150,0.3)" : "rgba(255,77,109,0.3)"}`,
                    }}>
                      {tx.type}
                    </span>

                    {/* Coin name */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 13, color: "white" }}>
                        {tx.coinSymbol?.toUpperCase()}
                      </div>
                      <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.35)" }}>
                        {(tx.quantity ?? 0).toFixed(4)} coins
                      </div>
                    </div>

                    {/* Value */}
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{
                        fontFamily: "'Orbitron', monospace",
                        fontSize: 12,
                        fontWeight: 600,
                        color: tx.type === "BUY" ? "#00d296" : "#ff4d6d",
                      }}>
                        {symbol}{(tx.total ?? 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </div>
                      {i === 0 && (
                        <div style={{
                          fontFamily: "'Rajdhani', sans-serif",
                          fontSize: 9,
                          color: "#EEBC1D",
                          textTransform: "uppercase",
                          letterSpacing: "1px",
                        }}>
                          just now
                        </div>
                      )}
                    </div>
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