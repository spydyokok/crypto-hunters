import axios from "axios";
import { useEffect, useState } from "react";
import { HistoricalChart } from "../config/api";
import { Line } from "react-chartjs-2";
import { CircularProgress } from "@material-ui/core";
import { CryptoState } from "../CryptoContext";
import BuySellModal from "./Trading/BuySellModal";
import PriceAlertModal from "./Trading/PriceAlertModal";

const DAYS = [
  { label: "24H",  value: 1   },
  { label: "7D",   value: 7   },
  { label: "1M",   value: 30  },
  { label: "3M",   value: 90  },
  { label: "1Y",   value: 365 },
];

const injectCSS = () => {
  if (document.getElementById("coininfo-css")) return;
  const s = document.createElement("style");
  s.id = "coininfo-css";
  s.textContent = `
    @keyframes ci-fade { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
    @keyframes ci-glow {
      0%,100%{box-shadow:0 0 10px rgba(0,212,255,0.2)}
      50%{box-shadow:0 0 22px rgba(0,212,255,0.55),0 0 40px rgba(0,212,255,0.15)}
    }
    @keyframes ci-border { 0%,100%{border-color:rgba(0,212,255,0.12)} 50%{border-color:rgba(0,212,255,0.38)} }
    @keyframes ci-spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

    .ci-root { animation: ci-fade 0.5s ease-out both; }

    .ci-day-btn {
      padding: 7px 16px; border-radius: 8px; cursor: pointer;
      font-family: 'Poppins', sans-serif !important;
      font-weight: 600; font-size: 12px; letter-spacing: 0.3px;
      transition: all 0.2s; border: 1px solid rgba(0,212,255,0.15);
      background: rgba(0,212,255,0.04); color: rgba(180,220,255,0.5);
    }
    .ci-day-btn:hover {
      background: rgba(0,212,255,0.1); color: #00d4ff;
      border-color: rgba(0,212,255,0.4);
    }
    .ci-day-btn.sel {
      background: rgba(0,212,255,0.18); color: #00d4ff;
      border-color: #00d4ff;
      box-shadow: 0 0 14px rgba(0,212,255,0.25);
    }

    .ci-action-btn {
      flex: 1; padding: 13px 0; border-radius: 12px; border: none;
      font-family: 'Poppins', sans-serif !important;
      font-weight: 700; font-size: 14px; cursor: pointer;
      transition: all 0.22s; letter-spacing: 0.3px;
    }
    .ci-action-btn:hover { transform: translateY(-2px); }

    .ci-soft-btn {
      flex: 1; padding: 11px 0; border-radius: 10px;
      font-family: 'Poppins', sans-serif !important;
      font-weight: 600; font-size: 13px; cursor: pointer;
      transition: all 0.2s; letter-spacing: 0.2px;
    }

    .ci-stat-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid rgba(0,212,255,0.06);
    }
    .ci-stat-row:last-child { border-bottom: none; }
  `;
  document.head.appendChild(s);
};

export default function CoinInfo({ coin }) {
  const [historicData, setHistoricData] = useState(null);
  const [days, setDays]                 = useState(1);
  const [loading, setLoading]           = useState(true);
  const [tradingOpen, setTradingOpen]   = useState(false);
  const [defaultTab, setDefaultTab]     = useState(0);
  const [alertOpen, setAlertOpen]       = useState(false);

  const { currency, symbol, isInWatchlist, addToWatchlist, removeFromWatchlist, wallet, portfolio } = CryptoState();

  const starred    = isInWatchlist(coin?.id);
  const holding    = portfolio?.[coin?.id];
  const heldAmount = holding?.amount ?? 0;
  const heldValue  = heldAmount * (coin?.market_data?.current_price?.[currency.toLowerCase()] ?? 0);
  const profit24h  = (coin?.market_data?.price_change_percentage_24h ?? 0) >= 0;
  const profit7d   = (coin?.market_data?.price_change_percentage_7d ?? 0) >= 0;
  const currentPrice = coin?.market_data?.current_price?.[currency.toLowerCase()] ?? 0;

  useEffect(() => {
    injectCSS();
  }, []);

  useEffect(() => {
    if (!coin?.id) return;
    setLoading(true);
    axios.get(HistoricalChart(coin.id, days, currency)).then((r) => {
      setHistoricData(r.data.prices);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [days, coin?.id, currency]);

  const chartColor = profit24h ? "#00d4ff" : "#ff4d6d";
  const chartBg    = profit24h ? "rgba(0,212,255,0.06)" : "rgba(255,77,109,0.06)";

  // Stat helper
  const fmt = (n, decimals = 2) => {
    if (!n && n !== 0) return "—";
    if (n >= 1e9)  return `${symbol}${(n/1e9).toFixed(2)}B`;
    if (n >= 1e6)  return `${symbol}${(n/1e6).toFixed(2)}M`;
    if (n >= 1e3)  return `${symbol}${n.toLocaleString(undefined, { maximumFractionDigits: decimals })}`;
    return `${symbol}${n.toFixed(decimals > 4 ? 6 : decimals)}`;
  };

  return (
    <div className="ci-root" style={{
      width: "72%",
      padding: "32px 36px 32px 24px",
      display: "flex",
      flexDirection: "column",
      gap: 20,
    }}>

      {/* ── Chart ──────────────────────────────────────────────── */}
      <div style={{
        background: "rgba(7,20,40,0.85)",
        backdropFilter: "blur(14px)",
        border: "1px solid rgba(0,212,255,0.12)",
        borderRadius: 20,
        padding: "24px 20px 16px",
        animation: "ci-border 5s ease-in-out infinite",
      }}>
        {/* Chart header */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16, flexWrap:"wrap", gap:10 }}>
          <div>
            <div style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:15, color:"white" }}>
              Price Chart
            </div>
            <div style={{ fontFamily:"'Poppins',sans-serif", fontSize:11, color:"rgba(180,220,255,0.4)", marginTop:2 }}>
              {coin?.name} · {currency}
            </div>
          </div>
          <div style={{ display:"flex", gap:6 }}>
            {DAYS.map((d) => (
              <button key={d.value}
                className={`ci-day-btn ${days === d.value ? "sel" : ""}`}
                onClick={() => setDays(d.value)}>
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chart area */}
        <div style={{ position:"relative", minHeight:260 }}>
          {loading ? (
            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:260 }}>
              <div style={{ position:"relative" }}>
                <CircularProgress style={{ color:"#00d4ff" }} size={48} thickness={2} />
                <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center",
                  fontFamily:"'Poppins',sans-serif", fontSize:8, color:"#00d4ff", fontWeight:700 }}>LOAD</div>
              </div>
            </div>
          ) : historicData ? (
            <Line
              data={{
                labels: historicData.map(([ts]) => {
                  const d = new Date(ts);
                  if (days === 1) {
                    const h = d.getHours(), m = d.getMinutes().toString().padStart(2,"0");
                    return `${h > 12 ? h-12 : h || 12}:${m} ${h >= 12 ? "PM":"AM"}`;
                  }
                  return d.toLocaleDateString("en-US", { month:"short", day:"numeric" });
                }),
                datasets: [{
                  data: historicData.map(([,p]) => p),
                  label: `${coin?.symbol?.toUpperCase()} Price`,
                  borderColor: chartColor,
                  borderWidth: 2,
                  backgroundColor: (ctx) => {
                    const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 260);
                    gradient.addColorStop(0, chartBg.replace("0.06", "0.18"));
                    gradient.addColorStop(1, "rgba(0,0,0,0)");
                    return gradient;
                  },
                  fill: true,
                  tension: 0.4,
                  pointRadius: 0,
                  pointHoverRadius: 5,
                  pointHoverBackgroundColor: chartColor,
                  pointHoverBorderColor: "white",
                  pointHoverBorderWidth: 2,
                }],
              }}
              options={{
                responsive: true,
                interaction: { mode:"index", intersect:false },
                plugins: {
                  legend: { display:false },
                  tooltip: {
                    backgroundColor: "rgba(7,20,40,0.95)",
                    borderColor: "rgba(0,212,255,0.3)",
                    borderWidth: 1,
                    titleColor: "rgba(180,220,255,0.6)",
                    bodyColor: "#00d4ff",
                    titleFont: { family:"Poppins", size:10 },
                    bodyFont:  { family:"Space Mono", size:12, weight:"bold" },
                    padding: 12,
                    callbacks: {
                      label: (ctx) => ` ${symbol}${Number(ctx.raw).toLocaleString(undefined,{maximumFractionDigits:4})}`,
                    },
                  },
                },
                scales: {
                  x: {
                    grid: { color:"rgba(0,212,255,0.05)", drawBorder:false },
                    ticks: { color:"rgba(180,220,255,0.3)", font:{ family:"Poppins", size:10 }, maxTicksLimit:8 },
                  },
                  y: {
                    grid: { color:"rgba(0,212,255,0.05)", drawBorder:false },
                    ticks: { color:"rgba(180,220,255,0.3)", font:{ family:"Poppins", size:10 },
                      callback: (v) => `${symbol}${Number(v).toLocaleString(undefined,{maximumFractionDigits:2})}` },
                    position: "right",
                  },
                },
              }}
            />
          ) : (
            <div style={{ textAlign:"center", color:"rgba(180,220,255,0.3)", fontFamily:"'Poppins',sans-serif", paddingTop:80 }}>Failed to load chart</div>
          )}
        </div>
      </div>

      {/* ── Key Stats ──────────────────────────────────────────── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
        gap: 12,
      }}>
        {[
          { label:"Current Price", value: fmt(currentPrice),               color:"#00d4ff" },
          { label:"24h Change",    value: `${profit24h?"+":""}${(coin?.market_data?.price_change_percentage_24h||0).toFixed(2)}%`, color:profit24h?"#00f5a0":"#ff4d6d" },
          { label:"7d Change",     value: `${profit7d?"+":""}${(coin?.market_data?.price_change_percentage_7d||0).toFixed(2)}%`, color:profit7d?"#00f5a0":"#ff4d6d" },
          { label:"Market Cap",    value: fmt(coin?.market_data?.market_cap?.[currency.toLowerCase()]), color:"#e0f4ff" },
          { label:"24h Volume",    value: fmt(coin?.market_data?.total_volume?.[currency.toLowerCase()]), color:"#e0f4ff" },
          { label:"Circulating",   value: `${(coin?.market_data?.circulating_supply/1e6||0).toFixed(2)}M`, color:"#e0f4ff" },
        ].map((stat) => (
          <div key={stat.label} style={{
            background: "rgba(10,31,61,0.8)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(0,212,255,0.1)",
            borderRadius: 14,
            padding: "14px 16px",
            animation: "ci-border 5s ease-in-out infinite",
          }}>
            <div style={{ fontFamily:"'Poppins',sans-serif", fontSize:10, fontWeight:500, color:"rgba(180,220,255,0.4)", textTransform:"uppercase", letterSpacing:"1px", marginBottom:6 }}>
              {stat.label}
            </div>
            <div style={{ fontFamily:"'Space Mono',monospace", fontSize:15, fontWeight:700, color:stat.color }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* ── Your Position ─────────────────────────────────────── */}
      {heldAmount > 0 && (
        <div style={{
          background: "linear-gradient(135deg,rgba(0,212,255,0.07),rgba(0,102,255,0.07))",
          border: "1px solid rgba(0,212,255,0.22)",
          borderRadius: 16,
          padding: "18px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}>
          <div>
            <div style={{ fontFamily:"'Poppins',sans-serif", fontSize:10, fontWeight:600, color:"rgba(0,212,255,0.6)", textTransform:"uppercase", letterSpacing:"1px", marginBottom:4 }}>
              Your Position
            </div>
            <div style={{ fontFamily:"'Space Mono',monospace", fontSize:16, fontWeight:700, color:"#00d4ff" }}>
              {heldAmount.toFixed(6)} {coin?.symbol?.toUpperCase()}
            </div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontFamily:"'Poppins',sans-serif", fontSize:10, fontWeight:600, color:"rgba(0,212,255,0.6)", textTransform:"uppercase", letterSpacing:"1px", marginBottom:4 }}>
              Current Value
            </div>
            <div style={{ fontFamily:"'Space Mono',monospace", fontSize:16, fontWeight:700, color:"#00f5a0" }}>
              {symbol}{heldValue.toLocaleString(undefined,{maximumFractionDigits:2})}
            </div>
          </div>
        </div>
      )}

      {/* ── Buy / Sell ─────────────────────────────────────────── */}
      <div style={{ display:"flex", gap:12 }}>
        <button className="ci-action-btn" style={{
          background:"linear-gradient(135deg,#00d4ff,#0066ff)",
          color:"white",
          boxShadow:"0 8px 24px rgba(0,212,255,0.3)",
        }} onClick={() => { setDefaultTab(0); setTradingOpen(true); }}>
          ↑ Buy {coin?.symbol?.toUpperCase()}
        </button>
        <button className="ci-action-btn" style={{
          background:"linear-gradient(135deg,#ff4d6d,#c9184a)",
          color:"white",
          boxShadow:"0 8px 24px rgba(255,77,109,0.25)",
        }} onClick={() => { setDefaultTab(1); setTradingOpen(true); }}>
          ↓ Sell {coin?.symbol?.toUpperCase()}
        </button>
      </div>

      {/* ── Watchlist + Alert ──────────────────────────────────── */}
      <div style={{ display:"flex", gap:10 }}>
        <button className="ci-soft-btn" style={{
          background: starred ? "rgba(0,212,255,0.12)" : "rgba(0,212,255,0.04)",
          border: starred ? "1px solid rgba(0,212,255,0.4)" : "1px solid rgba(0,212,255,0.15)",
          color: starred ? "#00d4ff" : "rgba(180,220,255,0.55)",
          boxShadow: starred ? "0 0 14px rgba(0,212,255,0.18)" : "none",
        }} onClick={() => starred ? removeFromWatchlist(coin.id) : addToWatchlist(coin)}>
          {starred ? "⭐ Watchlisted" : "☆ Add to Watchlist"}
        </button>
        <button className="ci-soft-btn" style={{
          background:"rgba(0,212,255,0.04)",
          border:"1px solid rgba(0,212,255,0.15)",
          color:"rgba(180,220,255,0.55)",
        }} onClick={() => setAlertOpen(true)}>
          🔔 Set Price Alert
        </button>
      </div>

      {/* ── Additional Market Data ─────────────────────────────── */}
      <div style={{
        background:"rgba(7,20,40,0.8)",
        border:"1px solid rgba(0,212,255,0.1)",
        borderRadius:18,
        padding:"20px 22px",
        animation:"ci-border 6s ease-in-out infinite",
      }}>
        <div style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13, color:"white", marginBottom:16, letterSpacing:"0.3px" }}>
          Market Intelligence
        </div>
        {[
          { label:"All-Time High",  value: fmt(coin?.market_data?.ath?.[currency.toLowerCase()]),                  sub: coin?.market_data?.ath_date?.[currency.toLowerCase()]?.slice(0,10) },
          { label:"All-Time Low",   value: fmt(coin?.market_data?.atl?.[currency.toLowerCase()]),                  sub: coin?.market_data?.atl_date?.[currency.toLowerCase()]?.slice(0,10) },
          { label:"52W High",       value: fmt(coin?.market_data?.high_24h?.[currency.toLowerCase()]),             sub: "24h high" },
          { label:"52W Low",        value: fmt(coin?.market_data?.low_24h?.[currency.toLowerCase()]),              sub: "24h low" },
          { label:"Fully Diluted",  value: fmt(coin?.market_data?.fully_diluted_valuation?.[currency.toLowerCase()]), sub: "valuation" },
          { label:"Max Supply",     value: coin?.market_data?.max_supply ? `${(coin.market_data.max_supply/1e6).toFixed(2)}M` : "∞", sub: "total" },
          { label:"Market Cap Rank",value: `#${coin?.market_cap_rank ?? "—"}`,                                    sub: "by market cap" },
          { label:"Sentiment",      value: `${coin?.sentiment_votes_up_percentage?.toFixed(0) ?? "—"}% Bullish`, sub: "community" },
        ].map((row) => (
          <div key={row.label} className="ci-stat-row">
            <div>
              <div style={{ fontFamily:"'Poppins',sans-serif", fontSize:13, fontWeight:500, color:"rgba(180,220,255,0.7)" }}>
                {row.label}
              </div>
              {row.sub && (
                <div style={{ fontFamily:"'Poppins',sans-serif", fontSize:10, color:"rgba(180,220,255,0.3)", marginTop:1 }}>
                  {row.sub}
                </div>
              )}
            </div>
            <div style={{ fontFamily:"'Space Mono',monospace", fontSize:13, fontWeight:700, color:"#e0f4ff" }}>
              {row.value}
            </div>
          </div>
        ))}
      </div>

      <BuySellModal coin={coin} open={tradingOpen} onClose={() => setTradingOpen(false)} defaultTab={defaultTab} />
      <PriceAlertModal coin={coin} open={alertOpen} onClose={() => setAlertOpen(false)} />
    </div>
  );
}