import React, { useEffect, useState } from "react";
import { MenuItem, Select } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { useHistory, useLocation } from "react-router-dom";
import { CryptoState } from "../CryptoContext";

/* ─── Tiny inline SVG nav icons (no emoji) ──────────────────────────── */
const SvgHome = ({ a }) => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <path d="M3 12L12 3L21 12" stroke={a ? "#00d4ff" : "rgba(180,220,255,.5)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5 10V20H9V15H15V20H19V10" stroke={a ? "#00d4ff" : "rgba(180,220,255,.5)"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const SvgPortfolio = ({ a }) => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="7" width="18" height="14" rx="2" stroke={a ? "#00d4ff" : "rgba(180,220,255,.5)"} strokeWidth="1.5"/>
    <path d="M8 7V5C8 3.9 8.9 3 10 3H14C15.1 3 16 3.9 16 5V7" stroke={a ? "#00d4ff" : "rgba(180,220,255,.5)"} strokeWidth="1.4"/>
    <path d="M3 13H21" stroke={a ? "#00d4ff" : "rgba(180,220,255,.5)"} strokeWidth="1" opacity=".4"/>
  </svg>
);
const SvgCompare = ({ a }) => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <path d="M7 4L3 8L7 12" stroke={a ? "#00d4ff" : "rgba(180,220,255,.5)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 8H17C18.7 8 20 9.3 20 11V12" stroke={a ? "#00d4ff" : "rgba(180,220,255,.5)"} strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M17 20L21 16L17 12" stroke={a ? "#00d4ff" : "rgba(180,220,255,.5)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 16H7C5.3 16 4 14.7 4 13V12" stroke={a ? "#00d4ff" : "rgba(180,220,255,.5)"} strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);
const SvgBell = ({ a }) => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <path d="M6 10C6 6.7 8.7 4 12 4C15.3 4 18 6.7 18 10V16H6V10Z" stroke={a ? "#00d4ff" : "rgba(180,220,255,.5)"} strokeWidth="1.5"/>
    <path d="M4 16H20" stroke={a ? "#00d4ff" : "rgba(180,220,255,.5)"} strokeWidth="1.4" strokeLinecap="round"/>
    <path d="M10 16C10 17.1 10.9 18 12 18C13.1 18 14 17.1 14 16" stroke={a ? "#00d4ff" : "rgba(180,220,255,.5)"} strokeWidth="1.2"/>
  </svg>
);
const SvgTrophy = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <path d="M8 3H16V13C16 15.2 14.2 17 12 17C9.8 17 8 15.2 8 13V3Z" stroke="rgba(180,220,255,.55)" strokeWidth="1.4"/>
    <path d="M8 5.5H5C5 5.5 4 9.5 7 11.5" stroke="rgba(180,220,255,.55)" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M16 5.5H19C19 5.5 20 9.5 17 11.5" stroke="rgba(180,220,255,.55)" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M9 17V20H15V17M7 20H17" stroke="rgba(180,220,255,.55)" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);
const SvgGamepad = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <rect x="2" y="8" width="20" height="12" rx="5" stroke="rgba(180,220,255,.55)" strokeWidth="1.4"/>
    <path d="M9 14H11M10 13V15" stroke="rgba(180,220,255,.55)" strokeWidth="1.6" strokeLinecap="round"/>
    <circle cx="15.5" cy="13" r="1" fill="rgba(180,220,255,.55)"/>
    <circle cx="15.5" cy="15" r="1" fill="rgba(180,220,255,.55)"/>
  </svg>
);
const SvgShield = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <path d="M12 3L20 7V13C20 17.5 16.5 21 12 22C7.5 21 4 17.5 4 13V7L12 3Z" stroke="rgba(180,220,255,.55)" strokeWidth="1.4" strokeLinejoin="round"/>
    <path d="M9 12L11 14L15 10" stroke="rgba(180,220,255,.55)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const SvgAI = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="5" width="14" height="14" rx="4" stroke="rgba(180,220,255,.55)" strokeWidth="1.4"/>
    <circle cx="9" cy="10" r="1.3" fill="rgba(180,220,255,.55)"/>
    <circle cx="15" cy="10" r="1.3" fill="rgba(180,220,255,.55)"/>
    <path d="M8.5 14C9.5 15.2 14.5 15.2 15.5 14" stroke="rgba(180,220,255,.55)" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M12 5V3M5 12H3M21 12H19" stroke="rgba(180,220,255,.55)" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);
const SvgSwap = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <path d="M7 4L3 8L7 12" stroke="rgba(180,220,255,.55)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 8H17C18.7 8 20 9.3 20 11V12" stroke="rgba(180,220,255,.55)" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M17 20L21 16L17 12" stroke="rgba(180,220,255,.55)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 16H7C5.3 16 4 14.7 4 13V12" stroke="rgba(180,220,255,.55)" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);
const SvgChevron = ({ open }) => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
    <path d={open ? "M6 15L12 9L18 15" : "M6 9L12 15L18 9"} stroke="rgba(180,220,255,.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const injectCSS = () => {
  if (document.getElementById("hdr-v5-css")) return;
  const s = document.createElement("style");
  s.id = "hdr-v5-css";
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');

    @keyframes hdr-border   { 0%,100%{border-bottom-color:rgba(0,212,255,.08)} 50%{border-bottom-color:rgba(0,212,255,.32)} }
    @keyframes hdr-glow     { 0%,88%,100%{text-shadow:0 0 8px rgba(0,212,255,.5),0 0 22px rgba(0,212,255,.18)} 91%{text-shadow:0 0 24px rgba(0,212,255,1),0 0 55px rgba(0,212,255,.45);opacity:.82} 94%{opacity:1} }
    @keyframes hdr-dot      { 0%,100%{opacity:1;box-shadow:0 0 5px #00d4ff} 50%{opacity:.25} }
    @keyframes hdr-badge    { 0%,100%{transform:scale(1);box-shadow:0 0 5px rgba(255,77,109,.4)} 50%{transform:scale(1.24);box-shadow:0 0 13px rgba(255,77,109,.75)} }
    @keyframes hdr-ticker   { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
    @keyframes hdr-scan     { 0%{top:-8%} 100%{top:112%} }
    @keyframes hdr-builder  { 0%,100%{color:rgba(0,212,255,.35)} 50%{color:rgba(0,212,255,.75);text-shadow:0 0 7px rgba(0,212,255,.28)} }
    @keyframes hdr-live     { 0%,100%{opacity:1;box-shadow:0 0 5px #00f5a0} 50%{opacity:.25} }

    .hdr-nav-btn {
      position:relative; background:transparent;
      border:1px solid transparent; border-radius:8px;
      padding:6px 11px;
      font-family:'Poppins',sans-serif !important; font-weight:600; font-size:12px;
      letter-spacing:.25px; color:rgba(180,220,255,.42);
      cursor:pointer; transition:all .2s;
      display:flex; align-items:center; gap:6px; white-space:nowrap;
    }
    .hdr-nav-btn:hover {
      color:#00d4ff; background:rgba(0,212,255,.08);
      border-color:rgba(0,212,255,.25);
      box-shadow:0 0 10px rgba(0,212,255,.16),0 0 24px rgba(0,212,255,.06);
    }
    .hdr-nav-btn.active {
      color:#00d4ff; background:rgba(0,212,255,.1);
      border-color:rgba(0,212,255,.32);
      box-shadow:0 0 10px rgba(0,212,255,.15),inset 0 0 10px rgba(0,212,255,.04);
    }
    .hdr-nav-btn.active::after {
      content:''; position:absolute; bottom:-1px; left:16%; width:68%; height:2px;
      background:linear-gradient(90deg,transparent,#00d4ff,transparent); border-radius:2px;
    }
    .hdr-drop {
      position:absolute; top:112%; right:0; background:#061222;
      border:1px solid rgba(0,212,255,.18); border-radius:14px; padding:8px;
      min-width:186px; box-shadow:0 22px 52px rgba(0,0,0,.7); z-index:9999;
      display:flex; flex-direction:column; gap:2px;
    }
    .hdr-drop-item {
      background:transparent; border:none; border-radius:8px;
      padding:10px 12px; color:rgba(180,220,255,.55);
      font-family:'Poppins',sans-serif !important; font-weight:500; font-size:12px;
      cursor:pointer; text-align:left; transition:all .15s;
      display:flex; align-items:center; gap:9px;
    }
    .hdr-drop-item:hover { background:rgba(0,212,255,.1); color:#00d4ff; }
    .hdr-drop-item.active { color:#00d4ff; background:rgba(0,212,255,.1); }
    .hdr-drop-sep {
      height:1px; background:rgba(0,212,255,.08); margin:3px 6px;
    }
  `;
  document.head.appendChild(s);
};

const useStyles = makeStyles(() => ({
  root: {
    position:"sticky", top:0, zIndex:1000,
    background:"rgba(2,9,23,0.96)",
    backdropFilter:"blur(28px)",
    borderBottom:"1px solid rgba(0,212,255,0.08)",
    animation:"hdr-border 4s ease-in-out infinite",
  },
  scanLine: {
    position:"absolute", left:0, right:0, height:"18%",
    background:"linear-gradient(180deg,transparent,rgba(0,212,255,.012),transparent)",
    animation:"hdr-scan 5.5s linear infinite",
    pointerEvents:"none", zIndex:0,
  },
  buildersBar: {
    background:"rgba(0,212,255,.02)",
    borderBottom:"1px solid rgba(0,212,255,.055)",
    padding:"5px 28px",
    display:"flex", alignItems:"center", justifyContent:"space-between",
    position:"relative", zIndex:1,
  },
  builderLabel: {
    fontFamily:"'Poppins',sans-serif",
    fontSize:9, fontWeight:500,
    color:"rgba(0,212,255,.28)", textTransform:"uppercase", letterSpacing:"2px", marginRight:8,
  },
  builderName: {
    fontFamily:"'Poppins',sans-serif",
    fontSize:10, fontWeight:600,
    color:"rgba(0,212,255,.48)", letterSpacing:".3px",
    animation:"hdr-builder 3.5s ease-in-out infinite",
  },
  builderSep: { color:"rgba(0,212,255,.18)", fontSize:7, margin:"0 5px" },
  versionTag: {
    fontFamily:"'Space Mono',monospace",
    fontSize:9, color:"rgba(0,212,255,.22)", letterSpacing:"1px",
  },
  navbar: {
    display:"flex", alignItems:"center",
    padding:"0 28px", height:54,
    position:"relative", zIndex:1, gap:6,
  },
  /* ── SF Pro Display logo ── */
  logo: {
    /* System SF Pro stack — renders natively on Apple devices,
       falls back to Helvetica Neue / system-ui everywhere else  */
    fontFamily:"-apple-system,'SF Pro Display','SF Pro Text','Helvetica Neue',BlinkMacSystemFont,system-ui,sans-serif",
    fontWeight:800, fontSize:20,
    letterSpacing:"-1.4px",
    animation:"hdr-glow 10s ease-in-out infinite",
    marginRight:20, cursor:"pointer",
    display:"flex", alignItems:"center", gap:10, flexShrink:0, userSelect:"none",
    textTransform:"none",
  },
  logoMark: {
    width:32, height:32, borderRadius:"50%",
    background:"linear-gradient(135deg,#00d4ff 0%,#0044ff 100%)",
    display:"flex", alignItems:"center", justifyContent:"center",
    boxShadow:"0 0 18px rgba(0,212,255,.55), 0 0 36px rgba(0,212,255,.2)",
    flexShrink:0,
  },
  /* Bitcoin ₿ inside the mark */
  logoMarkInner: {
    fontFamily:"-apple-system,'SF Pro Display',sans-serif",
    fontWeight:900, fontSize:15, color:"white",
    lineHeight:1, letterSpacing:"-1px",
  },
  navLinks: { display:"flex", alignItems:"center", gap:2, flex:1 },
  activeDot: {
    width:5, height:5, borderRadius:"50%", background:"#00d4ff",
    display:"inline-block", animation:"hdr-dot 2s ease-in-out infinite",
  },
  alertBadge: {
    background:"linear-gradient(135deg,#ff4d6d,#c9184a)",
    color:"white", borderRadius:"50%", width:15, height:15,
    fontSize:8, fontWeight:900, lineHeight:"15px",
    display:"inline-flex", alignItems:"center", justifyContent:"center",
    animation:"hdr-badge 2s ease-in-out infinite",
  },
  moreWrap: { position:"relative", flexShrink:0 },
  select: {
    "& .MuiOutlinedInput-root": {
      color:"#00d4ff",
      fontFamily:"'Poppins',sans-serif", fontWeight:600, fontSize:12,
      "& fieldset":{ borderColor:"rgba(0,212,255,.22)", borderRadius:8 },
      "&:hover fieldset":{ borderColor:"rgba(0,212,255,.5)" },
      "&.Mui-focused fieldset":{ borderColor:"#00d4ff" },
    },
    "& .MuiSelect-root":{ padding:"6px 28px 6px 10px" },
    "& .MuiSvgIcon-root":{ color:"#00d4ff" },
  },
  ticker: {
    height:27, background:"rgba(0,0,0,.5)",
    borderTop:"1px solid rgba(0,212,255,.04)",
    display:"flex", alignItems:"center", overflow:"hidden", position:"relative",
  },
  tickerLabel: {
    fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:8, letterSpacing:"2px",
    color:"#00d4ff", textTransform:"uppercase",
    padding:"0 12px", borderRight:"1px solid rgba(0,212,255,.12)",
    height:"100%", display:"flex", alignItems:"center",
    background:"rgba(0,212,255,.04)", flexShrink:0, zIndex:2,
  },
  tickerTrack: {
    display:"flex", alignItems:"center",
    animation:"hdr-ticker 28s linear infinite",
    willChange:"transform",
    "&:hover":{ animationPlayState:"paused" },
  },
  tickerItem: {
    display:"flex", alignItems:"center", gap:6,
    padding:"0 18px", height:27,
    borderRight:"1px solid rgba(255,255,255,.03)", flexShrink:0,
  },
  fadeEdge: {
    position:"absolute", right:0, top:0, width:55, height:"100%",
    background:"linear-gradient(270deg,rgba(2,9,23,.95),transparent)",
    zIndex:1, pointerEvents:"none",
  },
}));

/* ── Nav items — SVG icon components, no emojis ─────────────────────── */
const PRIMARY_NAV = [
  { label:"Home",      path:"/",          Icon: SvgHome      },
  { label:"Portfolio", path:"/portfolio", Icon: SvgPortfolio },
  { label:"Compare",   path:"/compare",   Icon: SvgCompare   },
  { label:"Alerts",    path:"/alerts",    Icon: SvgBell, badge: true },
];
const MORE_NAV = [
  { label:"Leaderboard", path:"/leaderboard", Icon: SvgTrophy  },
  { label:"Challenges",  path:"/challenges",  Icon: SvgGamepad },
  { label:"Staking",     path:"/staking",     Icon: SvgShield  },
  { label:"AI Predict",  path:"/predict",     Icon: SvgAI      },
  { label:"Converter",   path:"/converter",   Icon: SvgSwap    },
];

const DEMO_TXN = [
  { id:1, type:"BUY",  coinSymbol:"BTC",  coinImage:"https://coin-images.coingecko.com/coins/images/1/small/bitcoin.png",    quantity:0.0023, total:9820 },
  { id:2, type:"SELL", coinSymbol:"ETH",  coinImage:"https://coin-images.coingecko.com/coins/images/279/small/ethereum.png",  quantity:0.85,   total:6321 },
  { id:3, type:"BUY",  coinSymbol:"SOL",  coinImage:"https://coin-images.coingecko.com/coins/images/4128/small/solana.png",   quantity:4.2,    total:3804 },
  { id:4, type:"BUY",  coinSymbol:"BNB",  coinImage:"https://coin-images.coingecko.com/coins/images/825/small/bnb-icon2_2x.png", quantity:1.5, total:5250 },
  { id:5, type:"SELL", coinSymbol:"ADA",  coinImage:"https://coin-images.coingecko.com/coins/images/975/small/cardano.png",   quantity:820,    total:3772 },
  { id:6, type:"BUY",  coinSymbol:"XRP",  coinImage:"https://coin-images.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png", quantity:1200, total:2760 },
  { id:7, type:"SELL", coinSymbol:"DOGE", coinImage:"https://coin-images.coingecko.com/coins/images/5/small/dogecoin.png",    quantity:3400,   total:4760 },
  { id:8, type:"BUY",  coinSymbol:"AVAX", coinImage:"https://coin-images.coingecko.com/coins/images/12559/small/Avalanche_Circle_RedWhite_Trans.png", quantity:12, total:7320 },
];
const BUILDERS = ["Abhishek Sharma", "Yatharth Singh", "Tarun Kumar"];

/* ── Live dot SVG ── */
const LiveDot = () => (
  <svg width="7" height="7" viewBox="0 0 7 7">
    <circle cx="3.5" cy="3.5" r="3.5" fill="#00f5a0" style={{ animation:"hdr-live 1.4s ease-in-out infinite" }}/>
  </svg>
);


/* ── MetaMask wallet icon ── */
const MetaMaskIcon = () => (
  <svg width="18" height="18" viewBox="0 0 318.6 318.6" fill="none">
    <polygon fill="#E2761B" points="274.1,35.5 174.6,109.4 193.3,65.7"/>
    <polygon fill="#E4761B" points="44.4,35.5 143.1,110 125.2,65.7"/>
    <polygon fill="#E4761B" points="238.3,206.8 211.8,247.4 268.5,263 284.8,207.7"/>
    <polygon fill="#E4761B" points="33.8,207.7 50.1,263 106.8,247.4 80.3,206.8"/>
    <polygon fill="#E4761B" points="103.6,138.2 87.8,162.1 144.1,164.6 142.1,104.1"/>
    <polygon fill="#E4761B" points="214.9,138.2 176,103.4 174.6,164.6 230.8,162.1"/>
    <polygon fill="#E4761B" points="106.8,247.4 140.6,230.9 111.4,208.1"/>
    <polygon fill="#E4761B" points="177.9,230.9 211.8,247.4 207.1,208.1"/>
  </svg>
);

export default function Header() {
  const classes  = useStyles();
  const { currency, setCurrency, alerts, transactions, symbol } = CryptoState();
  const history  = useHistory();
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const [wallet,   setWallet]   = useState(null);
  const [wStatus,  setWStatus]  = useState("idle"); // idle | connecting | connected | error
  const [wError,   setWError]   = useState("");

  useEffect(() => { injectCSS(); }, []);

  /* ── Reconnect saved wallet on mount ── */
  useEffect(() => {
    const saved = localStorage.getItem("ch_wallet");
    if (saved) { setWallet(saved); setWStatus("connected"); }
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", (accounts) => {
        if (accounts.length === 0) { setWallet(null); setWStatus("idle"); localStorage.removeItem("ch_wallet"); }
        else { setWallet(accounts[0]); setWStatus("connected"); localStorage.setItem("ch_wallet", accounts[0]); }
      });
    }
  }, []);

  const connectWallet = async () => {
    if (!window.ethereum) {
      setWStatus("error");
      setWError("MetaMask not installed!");
      setTimeout(() => { setWStatus("idle"); setWError(""); }, 3500);
      window.open("https://metamask.io/download/", "_blank");
      return;
    }
    setWStatus("connecting");
    try {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setWallet(accounts[0]);
      setWStatus("connected");
      localStorage.setItem("ch_wallet", accounts[0]);
    } catch (err) {
      setWStatus("error");
      setWError(err.code === 4001 ? "Rejected" : "Failed");
      setTimeout(() => { setWStatus("idle"); setWError(""); }, 3000);
    }
  };

  const disconnectWallet = () => {
    setWallet(null); setWStatus("idle");
    localStorage.removeItem("ch_wallet");
  };

  const shortAddr = (a) => a ? a.slice(0,6) + "\u2026" + a.slice(-4) : "";

  const activeAlerts = (alerts || []).filter(a => !a.triggered).length;
  const txns         = transactions?.length > 0 ? transactions.slice(0,12) : DEMO_TXN;
  const loopTxns     = [...txns, ...txns];
  const isActive     = (p) => p === "/" ? location.pathname === "/" : location.pathname.startsWith(p);

  useEffect(() => {
    if (!moreOpen) return;
    const h = () => setMoreOpen(false);
    setTimeout(() => window.addEventListener("click", h), 0);
    return () => window.removeEventListener("click", h);
  }, [moreOpen]);

  return (
    <div className={classes.root}>
      <div className={classes.scanLine} />

      {/* ── Builders bar ─────────────────────────────────────────── */}
      <div className={classes.buildersBar}>
        <div style={{ display:"flex", alignItems:"center", flexWrap:"wrap", gap:2 }}>
          <span className={classes.builderLabel}>Built by</span>
          {BUILDERS.map((name, i) => (
            <React.Fragment key={name}>
              <span className={classes.builderName} style={{ animationDelay:`${i * 0.8}s` }}>{name}</span>
              {i < BUILDERS.length - 1 && <span className={classes.builderSep}>✦</span>}
            </React.Fragment>
          ))}
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ display:"flex", alignItems:"center", gap:5 }}>
            <LiveDot />
            <span style={{ fontFamily:"'Poppins',sans-serif", fontSize:9, color:"#00f5a0", fontWeight:600, letterSpacing:"1px" }}>LIVE</span>
          </div>
          <span className={classes.versionTag}>v2.0</span>
        </div>
      </div>

      {/* ── Main navbar ──────────────────────────────────────────── */}
      <div className={classes.navbar}>

        {/* CryptoHunter — SF Pro Display */}
        <div className={classes.logo} onClick={() => history.push("/")}>
          <div className={classes.logoMark}>
            {/* Custom ₿ rendered in SF Pro */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M7 6H15C16.7 6 18 7.3 18 9C18 10.3 17.3 11.3 16 11.7C17.6 12 19 13.3 19 15C19 17 17.3 18.5 15 18.5H7V6Z" fill="white" opacity="0.95"/>
              <path d="M10 6V4.5M14 6V4.5M10 18.5V20M14 18.5V20" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          {/* SF Pro text — weight contrast creates the "Hunter" accent */}
          <span style={{ fontWeight:800, letterSpacing:"-1.4px", color:"white" }}>Crypto</span>
          <span style={{ fontWeight:300, letterSpacing:"-.5px", color:"rgba(0,212,255,.6)" }}>Hunter</span>
        </div>

        {/* Primary nav */}
        <div className={classes.navLinks}>
          {PRIMARY_NAV.map(item => {
            const active = isActive(item.path);
            return (
              <button key={item.path}
                className={`hdr-nav-btn ${active ? "active" : ""}`}
                onClick={() => history.push(item.path)}
              >
                <item.Icon a={active} />
                {item.label}
                {item.badge && activeAlerts > 0 && (
                  <span className={classes.alertBadge}>{activeAlerts}</span>
                )}
                {active && <span className={classes.activeDot} />}
              </button>
            );
          })}

          {/* More dropdown */}
          <div className={classes.moreWrap}>
            <button
              className={`hdr-nav-btn ${MORE_NAV.some(n => isActive(n.path)) ? "active" : ""}`}
              onClick={(e) => { e.stopPropagation(); setMoreOpen(v => !v); }}
            >
              {/* Grid icon for "More" */}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="rgba(180,220,255,.5)" strokeWidth="1.5"/>
                <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="rgba(180,220,255,.5)" strokeWidth="1.5"/>
                <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="rgba(180,220,255,.5)" strokeWidth="1.5"/>
                <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="rgba(180,220,255,.5)" strokeWidth="1.5"/>
              </svg>
              More
              <SvgChevron open={moreOpen} />
            </button>
            {moreOpen && (
              <div className="hdr-drop" onClick={(e) => e.stopPropagation()}>
                {MORE_NAV.map((item, idx) => (
                  <React.Fragment key={item.path}>
                    {idx === 2 && <div className="hdr-drop-sep" />}
                    <button
                      className={`hdr-drop-item ${isActive(item.path) ? "active" : ""}`}
                      onClick={() => { history.push(item.path); setMoreOpen(false); }}
                    >
                      <item.Icon />
                      {item.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── Wallet Connect button ── */}
        {wStatus === "connected" && wallet ? (
          <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
            {/* Connected pill */}
            <div style={{
              display:"flex", alignItems:"center", gap:8,
              background:"rgba(0,245,160,.08)", border:"1px solid rgba(0,245,160,.3)",
              borderRadius:10, padding:"6px 12px",
              boxShadow:"0 0 12px rgba(0,245,160,.12)",
            }}>
              <div style={{ width:7,height:7,borderRadius:"50%",background:"#00f5a0",boxShadow:"0 0 6px #00f5a0",animation:"hdr-live 1.4s ease-in-out infinite",flexShrink:0 }} />
              <MetaMaskIcon />
              <span style={{ fontFamily:"inherit",fontWeight:700,fontSize:11,color:"#00f5a0",letterSpacing:".3px" }}>{shortAddr(wallet)}</span>
            </div>
            {/* Disconnect X */}
            <button onClick={disconnectWallet} title="Disconnect wallet" style={{
              background:"rgba(255,77,109,.08)", border:"1px solid rgba(255,77,109,.25)",
              borderRadius:8, width:28,height:28, cursor:"pointer",
              display:"flex",alignItems:"center",justifyContent:"center",
              color:"#ff4d6d",fontSize:13,fontWeight:700,transition:"all .2s",flexShrink:0,
            }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(255,77,109,.18)"}
              onMouseLeave={e=>e.currentTarget.style.background="rgba(255,77,109,.08)"}
            >✕</button>
          </div>
        ) : wStatus === "connecting" ? (
          <button disabled style={{
            display:"flex",alignItems:"center",gap:7,padding:"7px 14px",
            background:"rgba(167,139,250,.1)",border:"1px solid rgba(167,139,250,.3)",
            borderRadius:10,color:"#a78bfa",fontFamily:"inherit",fontWeight:700,fontSize:11,
            cursor:"not-allowed",flexShrink:0,
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{animation:"hdr-live 0.8s ease-in-out infinite"}}>
              <circle cx="12" cy="12" r="9" stroke="#a78bfa" strokeWidth="2" strokeDasharray="20 40" strokeLinecap="round"/>
            </svg>
            Connecting…
          </button>
        ) : wStatus === "error" ? (
          <div style={{
            display:"flex",alignItems:"center",gap:6,padding:"7px 12px",
            background:"rgba(255,77,109,.08)",border:"1px solid rgba(255,77,109,.3)",
            borderRadius:10,color:"#ff4d6d",fontFamily:"inherit",fontWeight:700,fontSize:11,flexShrink:0,
          }}>
            ⚠ {wError}
          </div>
        ) : (
          <button onClick={connectWallet} style={{
            display:"flex",alignItems:"center",gap:8,padding:"7px 14px",
            background:"linear-gradient(135deg,rgba(226,118,27,.15),rgba(226,118,27,.06))",
            border:"1px solid rgba(226,118,27,.4)",borderRadius:10,
            color:"#e2761b",fontFamily:"inherit",fontWeight:700,fontSize:11,
            cursor:"pointer",transition:"all .22s",flexShrink:0,letterSpacing:".3px",
            boxShadow:"0 0 14px rgba(226,118,27,.12)",
          }}
            onMouseEnter={e=>{e.currentTarget.style.background="linear-gradient(135deg,rgba(226,118,27,.25),rgba(226,118,27,.1))";e.currentTarget.style.borderColor="rgba(226,118,27,.7)";e.currentTarget.style.boxShadow="0 0 22px rgba(226,118,27,.3)";}}
            onMouseLeave={e=>{e.currentTarget.style.background="linear-gradient(135deg,rgba(226,118,27,.15),rgba(226,118,27,.06))";e.currentTarget.style.borderColor="rgba(226,118,27,.4)";e.currentTarget.style.boxShadow="0 0 14px rgba(226,118,27,.12)";}}
          >
            <MetaMaskIcon />
            Connect Wallet
          </button>
        )}

        {/* Currency selector */}
        <Select variant="outlined" value={currency}
          onChange={(e) => setCurrency(e.target.value)} className={classes.select}>
          <MenuItem value="USD">USD</MenuItem>
          <MenuItem value="INR">INR</MenuItem>
        </Select>
      </div>

      {/* ── Live ticker ──────────────────────────────────────────── */}
      <div className={classes.ticker}>
        <div className={classes.tickerLabel}>
          <LiveDot />
          <span style={{ marginLeft:5 }}>LIVE</span>
        </div>
        <div style={{ overflow:"hidden", flex:1 }}>
          <div className={classes.tickerTrack}>
            {loopTxns.map((tx, i) => (
              <div key={`${tx.id}-${i}`} className={classes.tickerItem}>
                {tx.coinImage && (
                  <img src={tx.coinImage} alt=""
                    style={{ width:13, height:13, borderRadius:"50%" }}
                    onError={e => e.target.style.display = "none"} />
                )}
                <span style={{
                  fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:8,
                  letterSpacing:".5px", textTransform:"uppercase",
                  padding:"1px 5px", borderRadius:3,
                  background: tx.type === "BUY" ? "rgba(0,245,160,.1)" : "rgba(255,77,109,.1)",
                  color:       tx.type === "BUY" ? "#00f5a0" : "#ff4d6d",
                  border:     `1px solid ${tx.type === "BUY" ? "rgba(0,245,160,.28)" : "rgba(255,77,109,.28)"}`,
                }}>{tx.type}</span>
                <span style={{ fontFamily:"'Poppins',sans-serif", fontSize:11, color:"rgba(180,220,255,.45)" }}>
                  {(tx.quantity ?? 0).toFixed(4)} {tx.coinSymbol}
                </span>
                <span style={{ fontFamily:"'Space Mono',monospace", fontSize:9, fontWeight:600, color: tx.type === "BUY" ? "#00f5a0" : "#ff4d6d" }}>
                  {symbol}{(tx.total ?? 0).toFixed(0)}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className={classes.fadeEdge} />
      </div>
    </div>
  );
}