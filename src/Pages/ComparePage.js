import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import axios from "axios";
import OceanBackground from "../components/OceanBackground";
import CoinSearch from "../components/CoinSearch";
import { NeonCompare, IcArrowUp, IcArrowDown } from "../components/NeonIcons";
import { HistoricalChart, CoinList } from "../config/api";
import { CryptoState } from "../CryptoContext";

const SF = "-apple-system,'SF Pro Display','SF Pro Text','Helvetica Neue',BlinkMacSystemFont,system-ui,sans-serif";

const PERIODS = [
  { label: "24H", value: 1   },
  { label: "7D",  value: 7   },
  { label: "1M",  value: 30  },
  { label: "3M",  value: 90  },
  { label: "1Y",  value: 365 },
];

export default function ComparePage() {
  const { currency, symbol } = CryptoState();
  const [coins,   setCoins]   = useState([]);
  const [coinA,   setCoinA]   = useState("bitcoin");
  const [coinB,   setCoinB]   = useState("ethereum");
  const [days,    setDays]    = useState(7);
  const [dataA,   setDataA]   = useState(null);
  const [dataB,   setDataB]   = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get(CoinList(currency)).then(r => setCoins((r.data || []).slice(0, 100)));
  }, [currency]);

  useEffect(() => {
    setLoading(true); setDataA(null); setDataB(null);
    Promise.all([
      axios.get(HistoricalChart(coinA, days, currency)),
      axios.get(HistoricalChart(coinB, days, currency)),
    ]).then(([rA, rB]) => {
      setDataA(rA.data.prices);
      setDataB(rB.data.prices);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [coinA, coinB, days, currency]);

  const cA = coins.find(c => c.id === coinA);
  const cB = coins.find(c => c.id === coinB);

  return (
    <div className="ocean-page">
      <OceanBackground />
      <div className="ocean-content" style={{ maxWidth: 1000, margin: "0 auto", padding: "52px 24px 80px" }}>

        {/* ── Header ── */}
        <div className="oc-pop-1" style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 40 }}>
          <NeonCompare sz={56} ic={26} />
          <div>
            <div className="oc-eyebrow">Analysis</div>
            <div className="oc-title">Compare Coins</div>
            <div className="oc-subtitle">Search and compare any two coins side-by-side with live chart data</div>
          </div>
        </div>

        {/* ── Coin selectors ── */}
        <div className="oc-card oc-pop-2" style={{ padding: 22, marginBottom: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 40px 1fr", gap: 14, alignItems: "flex-end", marginBottom: 18 }}>

            <CoinSearch
              label="Coin A"
              color="#00d4ff"
              coins={coins}
              selectedId={coinA}
              onSelect={setCoinA}
            />

            <div style={{ textAlign: "center", paddingBottom: 12, fontFamily: SF, fontSize: 12, color: "rgba(0,212,255,.3)" }}>vs</div>

            <CoinSearch
              label="Coin B"
              color="#00f5a0"
              coins={coins}
              selectedId={coinB}
              onSelect={setCoinB}
            />
          </div>

          {/* Period pills */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {PERIODS.map(p => (
              <button key={p.value} onClick={() => setDays(p.value)} style={{
                padding: "7px 16px", borderRadius: 8, cursor: "pointer",
                fontFamily: SF, fontWeight: 600, fontSize: 12,
                background: days === p.value ? "rgba(0,212,255,.18)" : "rgba(0,212,255,.04)",
                color:      days === p.value ? "#00d4ff" : "rgba(180,220,255,.5)",
                border:     `1px solid ${days === p.value ? "#00d4ff" : "rgba(0,212,255,.15)"}`,
                boxShadow:  days === p.value ? "0 0 14px rgba(0,212,255,.25)" : "none",
                transition: "all .2s",
              }}>{p.label}</button>
            ))}
          </div>
        </div>

        {/* ── Chart ── */}
        <div className="oc-card oc-pop-3" style={{ padding: "24px 20px 16px", marginBottom: 20 }}>
          {loading ? (
            <div style={{ height: 300, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(180,220,255,.3)", fontSize: 14 }}>
              Loading chart data…
            </div>
          ) : dataA && dataB ? (
            <Line
              data={{
                labels: dataA.map(([ts]) => {
                  const d = new Date(ts);
                  return days === 1
                    ? d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
                    : d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
                }),
                datasets: [
                  { data: dataA.map(([,p]) => p), label: cA?.symbol?.toUpperCase() || coinA, borderColor: "#00d4ff", borderWidth: 2, tension: 0.4, pointRadius: 0, pointHoverRadius: 5, backgroundColor: "rgba(0,212,255,.07)", fill: true },
                  { data: dataB.map(([,p]) => p), label: cB?.symbol?.toUpperCase() || coinB, borderColor: "#00f5a0", borderWidth: 2, tension: 0.4, pointRadius: 0, pointHoverRadius: 5, backgroundColor: "rgba(0,245,160,.07)", fill: true },
                ],
              }}
              options={{
                responsive: true,
                interaction: { mode: "index", intersect: false },
                plugins: {
                  legend: { labels: { color: "rgba(180,220,255,.6)", font: { family: "SF Pro Display", size: 12 }, usePointStyle: true } },
                  tooltip: {
                    backgroundColor: "rgba(7,20,40,.96)", borderColor: "rgba(0,212,255,.3)", borderWidth: 1,
                    titleColor: "rgba(180,220,255,.6)", bodyFont: { family: "Space Mono", size: 12 }, padding: 12,
                    callbacks: { label: ctx => `${ctx.dataset.label}: ${symbol}${Number(ctx.raw).toLocaleString(undefined,{maximumFractionDigits:4})}` },
                  },
                },
                scales: {
                  x: { grid: { color: "rgba(0,212,255,.05)" }, ticks: { color: "rgba(180,220,255,.3)", font: { family: "SF Pro Display", size: 10 }, maxTicksLimit: 8 } },
                  y: { grid: { color: "rgba(0,212,255,.05)" }, ticks: { color: "rgba(180,220,255,.3)", font: { family: "SF Pro Display", size: 10 }, callback: v => `${symbol}${Number(v).toLocaleString(undefined,{maximumFractionDigits:2})}` }, position: "right" },
                },
              }}
            />
          ) : null}
        </div>

        {/* ── Side-by-side stats ── */}
        {cA && cB && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[{ c: cA, color: "#00d4ff", cls: "oc-pop-4" }, { c: cB, color: "#00f5a0", cls: "oc-pop-5" }].map(({ c, color, cls }) => {
              const pct = c.price_change_percentage_24h || 0;
              const up  = pct >= 0;
              return (
                <div key={c.id} className={`oc-card ${cls}`} style={{ padding: "22px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", border: `2px solid ${color}45`, overflow: "hidden", background: `${color}12`, flexShrink: 0 }}>
                      <img src={c.image} alt="" style={{ width: "100%", height: "100%" }} onError={e => e.target.style.display = "none"} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15, color: "white" }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: "rgba(180,220,255,.4)" }}>{c.symbol.toUpperCase()}</div>
                    </div>
                    <div style={{ marginLeft: "auto", width: 8, height: 8, borderRadius: "50%", background: color, boxShadow: `0 0 8px ${color}` }} />
                  </div>
                  {[
                    { l: "Price",      v: `${symbol}${c.current_price?.toLocaleString(undefined,{maximumFractionDigits:2})}`, isUp: null },
                    { l: "24h Change", v: `${up?"+":""}${pct.toFixed(2)}%`, isUp: up },
                    { l: "Market Cap", v: `${symbol}${((c.market_cap||0)/1e9).toFixed(2)}B`, isUp: null },
                    { l: "Volume 24h", v: `${symbol}${((c.total_volume||0)/1e6).toFixed(0)}M`, isUp: null },
                    { l: "MCap Rank",  v: `#${c.market_cap_rank||"—"}`, isUp: null },
                  ].map(({ l, v, isUp }) => (
                    <div key={l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid rgba(0,212,255,.06)" }}>
                      <span style={{ fontSize: 12, color: "rgba(180,220,255,.45)" }}>{l}</span>
                      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                        {isUp === true  && <IcArrowUp   size={11} color="#00f5a0" />}
                        {isUp === false && <IcArrowDown size={11} color="#ff4d6d" />}
                        <span className="oc-mono" style={{ fontSize: 12, fontWeight: 700, color: isUp === true ? "#00f5a0" : isUp === false ? "#ff4d6d" : "white" }}>{v}</span>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}