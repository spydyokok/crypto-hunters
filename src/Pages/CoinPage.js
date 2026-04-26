import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { SingleCoin } from "../config/api";
import { CryptoState } from "../CryptoContext";
import CoinInfo from "../components/CoinInfo";
import { LinearProgress } from "@material-ui/core";

const injectCSS = () => {
  if (document.getElementById("coinpage-css")) return;
  const s = document.createElement("style");
  s.id = "coinpage-css";
  s.textContent = `
    @keyframes cp-fade { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
    @keyframes cp-glow  {
      0%,100%{ box-shadow:0 0 10px rgba(0,212,255,0.15) }
      50%{ box-shadow:0 0 24px rgba(0,212,255,0.4),0 0 50px rgba(0,212,255,0.1) }
    }
    @keyframes cp-border { 0%,100%{border-color:rgba(0,212,255,0.12)} 50%{border-color:rgba(0,212,255,0.38)} }
    @keyframes cp-spin { to{transform:rotate(360deg)} }
    .cp-page { animation:cp-fade 0.5s ease-out; }
    .cp-sidebar-card {
      background:rgba(10,31,61,0.85);
      backdrop-filter:blur(14px);
      border:1px solid rgba(0,212,255,0.12);
      border-radius:18px; padding:22px;
      animation:cp-border 5s ease-in-out infinite;
      transition:all 0.2s;
    }
    .cp-sidebar-card:hover { border-color:rgba(0,212,255,0.3); }
    .cp-rank-badge {
      display:inline-flex; align-items:center; gap:6px;
      background:rgba(0,212,255,0.1);
      border:1px solid rgba(0,212,255,0.25);
      border-radius:20px; padding:4px 14px;
      font-family:'Poppins',sans-serif; font-weight:700; font-size:12px;
      color:#00d4ff; letter-spacing:0.5px;
    }
    .cp-tag {
      display:inline-block; padding:4px 10px; border-radius:6px;
      font-family:'Poppins',sans-serif; font-weight:600; font-size:11px;
      cursor:pointer; transition:all 0.15s; margin:3px;
      background:rgba(0,212,255,0.06);
      border:1px solid rgba(0,212,255,0.18);
      color:rgba(0,212,255,0.7);
    }
    .cp-tag:hover { background:rgba(0,212,255,0.14); color:#00d4ff; }
  `;
  document.head.appendChild(s);
};

export default function CoinPage() {
  const { id }      = useParams();
  const { currency, symbol } = CryptoState();
  const [coin, setCoin]      = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    injectCSS();
    setLoading(true);
    axios.get(SingleCoin(id)).then((r) => {
      setCoin(r.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div style={{ minHeight:"100vh", background:"#020917", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:16 }}>
      <div style={{
        width:56, height:56, border:"2px solid rgba(0,212,255,0.15)",
        borderTopColor:"#00d4ff", borderRadius:"50%",
        animation:"cp-spin 1s linear infinite",
      }} />
      <div style={{ fontFamily:"'Poppins',sans-serif", fontSize:13, color:"rgba(0,212,255,0.5)", letterSpacing:"2px", textTransform:"uppercase" }}>
        Loading {id}...
      </div>
    </div>
  );

  if (!coin) return (
    <div style={{ minHeight:"100vh", background:"#020917", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ fontFamily:"'Poppins',sans-serif", color:"rgba(180,220,255,0.4)" }}>Failed to load coin data.</div>
    </div>
  );

  const price    = coin.market_data?.current_price?.[currency.toLowerCase()] ?? 0;
  const pct24h   = coin.market_data?.price_change_percentage_24h ?? 0;
  const profit   = pct24h >= 0;
  const mcap     = coin.market_data?.market_cap?.[currency.toLowerCase()] ?? 0;
  const vol      = coin.market_data?.total_volume?.[currency.toLowerCase()] ?? 0;

  // Strip HTML from description
  const description = coin.description?.en?.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").slice(0, 500) || "";

  return (
    <div className="cp-page" style={{
      minHeight:"100vh",
      background:"linear-gradient(180deg,#020917 0%,#071428 60%,#020917 100%)",
      position:"relative",
      overflow:"hidden",
    }}>

      {/* Background glow orbs */}
      <div style={{ position:"absolute",top:"5%",right:"5%",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(0,102,255,0.06),transparent 70%)",pointerEvents:"none" }} />
      <div style={{ position:"absolute",bottom:"10%",left:"0%",width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(0,212,255,0.04),transparent 70%)",pointerEvents:"none" }} />

      <div style={{ maxWidth:1200, margin:"0 auto", padding:"36px 24px", position:"relative", zIndex:1 }}>

        {/* ── Breadcrumb ──────────────────────────────────────── */}
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:28 }}>
          <a href="/" style={{ fontFamily:"'Poppins',sans-serif",fontSize:12,color:"rgba(0,212,255,0.5)",textDecoration:"none",fontWeight:500 }}>Home</a>
          <span style={{ color:"rgba(0,212,255,0.25)",fontSize:12 }}>›</span>
          <a href="/" style={{ fontFamily:"'Poppins',sans-serif",fontSize:12,color:"rgba(0,212,255,0.5)",textDecoration:"none",fontWeight:500 }}>Markets</a>
          <span style={{ color:"rgba(0,212,255,0.25)",fontSize:12 }}>›</span>
          <span style={{ fontFamily:"'Poppins',sans-serif",fontSize:12,color:"#00d4ff",fontWeight:600 }}>{coin.name}</span>
        </div>

        {/* ── Main layout ─────────────────────────────────────── */}
        <div style={{ display:"flex", gap:0, alignItems:"flex-start", flexWrap:"wrap" }}>

          {/* ══ SIDEBAR ════════════════════════════════════════ */}
          <div style={{ width:"28%", minWidth:260, padding:"0 20px 0 0", display:"flex", flexDirection:"column", gap:16 }}>

            {/* Identity card */}
            <div className="cp-sidebar-card" style={{ textAlign:"center" }}>

              {/* Coin image with glow */}
              <div style={{ position:"relative", display:"inline-block", marginBottom:16 }}>
                <div style={{
                  position:"absolute", inset:"-8px",
                  borderRadius:"50%",
                  background:`radial-gradient(circle, ${profit?"rgba(0,212,255,0.2)":"rgba(255,77,109,0.2)"}, transparent 70%)`,
                  animation:"cp-glow 3s ease-in-out infinite",
                }} />
                <img
                  src={coin.image?.large}
                  alt={coin.name}
                  style={{ width:80, height:80, borderRadius:"50%", border:`2px solid ${profit?"rgba(0,212,255,0.4)":"rgba(255,77,109,0.4)"}`, position:"relative", zIndex:1 }}
                  onError={(e) => { e.target.style.display="none"; }}
                />
              </div>

              {/* Rank */}
              <div style={{ marginBottom:10 }}>
                <span className="cp-rank-badge">◈ Rank #{coin.market_cap_rank}</span>
              </div>

              {/* Name */}
              <div style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:22, color:"white", letterSpacing:"-0.3px", marginBottom:2 }}>
                {coin.name}
              </div>
              <div style={{ fontFamily:"'Poppins',sans-serif", fontWeight:500, fontSize:13, color:"rgba(180,220,255,0.4)", marginBottom:18, textTransform:"uppercase", letterSpacing:"1px" }}>
                {coin.symbol}
              </div>

              {/* Price */}
              <div style={{ fontFamily:"'Space Mono',monospace", fontWeight:700, fontSize:28, color:"white", letterSpacing:"-0.5px", marginBottom:6 }}>
                {symbol}{price.toLocaleString(undefined, { maximumFractionDigits: price < 1 ? 6 : 2 })}
              </div>

              {/* 24h badge */}
              <div style={{
                display:"inline-flex", alignItems:"center", gap:6,
                padding:"6px 16px", borderRadius:10,
                background: profit ? "rgba(0,245,160,0.1)" : "rgba(255,77,109,0.1)",
                border:`1px solid ${profit?"rgba(0,245,160,0.25)":"rgba(255,77,109,0.25)"}`,
                color: profit ? "#00f5a0" : "#ff4d6d",
                fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:14,
              }}>
                {profit ? "▲" : "▼"} {Math.abs(pct24h).toFixed(2)}%
                <span style={{ fontWeight:400, fontSize:11, opacity:0.7 }}>24h</span>
              </div>
            </div>

            {/* Market snapshot */}
            <div className="cp-sidebar-card">
              <div style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13, color:"white", marginBottom:16 }}>
                Market Snapshot
              </div>
              {[
                { label:"Market Cap",    value: mcap >= 1e9 ? `${symbol}${(mcap/1e9).toFixed(2)}B` : `${symbol}${(mcap/1e6).toFixed(2)}M` },
                { label:"24h Volume",    value: vol  >= 1e9 ? `${symbol}${(vol/1e9).toFixed(2)}B`  : `${symbol}${(vol/1e6).toFixed(2)}M` },
                { label:"Vol/MCap",      value: mcap > 0 ? `${(vol/mcap*100).toFixed(2)}%` : "—" },
                { label:"24h High",      value: `${symbol}${(coin.market_data?.high_24h?.[currency.toLowerCase()]||0).toLocaleString(undefined,{maximumFractionDigits:2})}` },
                { label:"24h Low",       value: `${symbol}${(coin.market_data?.low_24h?.[currency.toLowerCase()]||0).toLocaleString(undefined,{maximumFractionDigits:2})}` },
                { label:"Circ. Supply",  value: `${(coin.market_data?.circulating_supply/1e6||0).toFixed(2)}M` },
              ].map((row) => (
                <div key={row.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 0", borderBottom:"1px solid rgba(0,212,255,0.06)" }}>
                  <span style={{ fontFamily:"'Poppins',sans-serif", fontSize:12, color:"rgba(180,220,255,0.45)", fontWeight:500 }}>{row.label}</span>
                  <span style={{ fontFamily:"'Space Mono',monospace", fontSize:12, color:"#e0f4ff", fontWeight:700 }}>{row.value}</span>
                </div>
              ))}
            </div>

            {/* Price changes */}
            <div className="cp-sidebar-card">
              <div style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13, color:"white", marginBottom:14 }}>
                Price Performance
              </div>
              {[
                { label:"1h",   val: coin.market_data?.price_change_percentage_1h_in_currency?.[currency.toLowerCase()] },
                { label:"24h",  val: coin.market_data?.price_change_percentage_24h },
                { label:"7d",   val: coin.market_data?.price_change_percentage_7d },
                { label:"30d",  val: coin.market_data?.price_change_percentage_30d },
                { label:"1y",   val: coin.market_data?.price_change_percentage_1y },
              ].map((row) => {
                const up = (row.val ?? 0) >= 0;
                const w  = Math.min(Math.abs(row.val ?? 0) / 50 * 100, 100);
                return (
                  <div key={row.label} style={{ marginBottom:10 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                      <span style={{ fontFamily:"'Poppins',sans-serif", fontSize:11, fontWeight:600, color:"rgba(180,220,255,0.45)", textTransform:"uppercase", letterSpacing:"0.8px" }}>{row.label}</span>
                      <span style={{ fontFamily:"'Poppins',sans-serif", fontSize:12, fontWeight:700, color: up?"#00f5a0":"#ff4d6d" }}>
                        {up?"+":""}{(row.val??0).toFixed(2)}%
                      </span>
                    </div>
                    <div style={{ height:4, borderRadius:2, background:"rgba(0,212,255,0.07)", overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${w}%`, borderRadius:2,
                        background: up?"linear-gradient(90deg,#00f5a0,#00d4ff)":"linear-gradient(90deg,#ff4d6d,#c9184a)",
                        transition:"width 1s",
                      }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* About */}
            {description && (
              <div className="cp-sidebar-card">
                <div style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13, color:"white", marginBottom:12 }}>
                  About {coin.name}
                </div>
                <div style={{ fontFamily:"'Poppins',sans-serif", fontSize:12, color:"rgba(180,220,255,0.5)", lineHeight:1.75, fontWeight:400 }}>
                  {description}{description.length === 500 ? "…" : ""}
                </div>
              </div>
            )}

            {/* Categories */}
            {coin.categories?.length > 0 && (
              <div className="cp-sidebar-card">
                <div style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13, color:"white", marginBottom:10 }}>
                  Categories
                </div>
                <div>
                  {coin.categories.slice(0, 8).map((cat) => (
                    <span key={cat} className="cp-tag">{cat}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Links */}
            {(coin.links?.homepage?.[0] || coin.links?.twitter_screen_name) && (
              <div className="cp-sidebar-card">
                <div style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13, color:"white", marginBottom:12 }}>
                  Official Links
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  {coin.links?.homepage?.[0] && (
                    <a href={coin.links.homepage[0]} target="_blank" rel="noreferrer"
                      style={{ fontFamily:"'Poppins',sans-serif", fontSize:12, color:"#00d4ff", textDecoration:"none", fontWeight:500, display:"flex", alignItems:"center", gap:6 }}>
                      🌐 Official Website
                    </a>
                  )}
                  {coin.links?.twitter_screen_name && (
                    <a href={`https://twitter.com/${coin.links.twitter_screen_name}`} target="_blank" rel="noreferrer"
                      style={{ fontFamily:"'Poppins',sans-serif", fontSize:12, color:"#00d4ff", textDecoration:"none", fontWeight:500, display:"flex", alignItems:"center", gap:6 }}>
                      𝕏 @{coin.links.twitter_screen_name}
                    </a>
                  )}
                  {coin.links?.subreddit_url && (
                    <a href={coin.links.subreddit_url} target="_blank" rel="noreferrer"
                      style={{ fontFamily:"'Poppins',sans-serif", fontSize:12, color:"#00d4ff", textDecoration:"none", fontWeight:500, display:"flex", alignItems:"center", gap:6 }}>
                      🔴 Reddit Community
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ══ CHART + TRADING PANEL ══════════════════════════ */}
          <CoinInfo coin={coin} />
        </div>
      </div>
    </div>
  );
}