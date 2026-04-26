import React, { useState, useEffect } from "react";
import axios from "axios";
import OceanBackground from "../components/OceanBackground";
import CoinSearch from "../components/CoinSearch";
import { NeonAI, NeonBox, IcAI, IcArrowUp, IcArrowDown, IcChart, IcShield, IcSignalUp, IcSignalDown, IcSignalHold } from "../components/NeonIcons";
import { CoinList } from "../config/api";
import { CryptoState } from "../CryptoContext";

const SF = "-apple-system,'SF Pro Display','SF Pro Text','Helvetica Neue',BlinkMacSystemFont,system-ui,sans-serif";

/* ── Signal config ───────────────────────────────────────────────── */
const SIGNALS = {
  "Strong Buy":  { color: "#00f5a0", Icon: IcSignalUp,   bg: "rgba(0,245,160,.1)",  border: "rgba(0,245,160,.3)"  },
  "Buy":         { color: "#00d4ff", Icon: IcSignalUp,   bg: "rgba(0,212,255,.1)",  border: "rgba(0,212,255,.3)"  },
  "Hold":        { color: "#ffd60a", Icon: IcSignalHold, bg: "rgba(255,214,10,.1)", border: "rgba(255,214,10,.3)" },
  "Sell":        { color: "#ff8c00", Icon: IcSignalDown, bg: "rgba(255,140,0,.1)",  border: "rgba(255,140,0,.3)"  },
  "Strong Sell": { color: "#ff4d6d", Icon: IcSignalDown, bg: "rgba(255,77,109,.1)", border: "rgba(255,77,109,.3)" },
};

function getSignal(coin) {
  const p24      = coin.price_change_percentage_24h || 0;
  const p7       = coin.price_change_percentage_7d_in_currency || coin.price_change_percentage_7d || 0;
  const volRatio = (coin.total_volume || 0) / (coin.market_cap || 1);

  let score = 0;
  score += p24 > 5 ? 2 : p24 > 2 ? 1 : p24 < -5 ? -2 : p24 < -2 ? -1 : 0;
  score += p7  > 10 ? 2 : p7  > 4 ? 1 : p7  < -10 ? -2 : p7  < -4 ? -1 : 0;
  score += volRatio > 0.1 ? 1 : volRatio < 0.03 ? -1 : 0;
  score += (coin.market_cap_rank || 100) <= 10 ? 1 : 0;

  const label      = score >= 4 ? "Strong Buy" : score >= 2 ? "Buy" : score <= -4 ? "Strong Sell" : score <= -2 ? "Sell" : "Hold";
  const confidence = Math.min(95, 50 + Math.abs(score) * 9);
  const t24        = coin.current_price * (1 + p24 / 100 * 0.4);
  const t7         = coin.current_price * (1 + p7  / 100 * 0.5);
  const t30        = coin.current_price * (1 + (p7 * 3) / 100 * 0.35);

  return { label, confidence, t24, t7, t30, p24, p7, volRatio, score };
}

/* ── Main page ───────────────────────────────────────────────────── */
export default function PredictionPage() {
  const { currency, symbol } = CryptoState();
  const [coins,     setCoins]     = useState([]);
  const [coinId,    setCoinId]    = useState("bitcoin");
  const [result,    setResult]    = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    axios.get(CoinList(currency)).then(r => setCoins((r.data || []).slice(0, 100)));
  }, [currency]);

  const analyze = () => {
    const coin = coins.find(c => c.id === coinId);
    if (!coin) return;
    setAnalyzing(true);
    setResult(null);
    setTimeout(() => { setResult(getSignal(coin)); setAnalyzing(false); }, 1400);
  };

  const coin = coins.find(c => c.id === coinId);
  const sig  = result ? SIGNALS[result.label] : null;

  return (
    <div className="ocean-page">
      <OceanBackground />
      <div className="ocean-content" style={{ maxWidth: 780, margin: "0 auto", padding: "52px 24px 80px" }}>

        {/* ── Header ── */}
        <div className="oc-pop-1" style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 40 }}>
          <NeonAI sz={56} ic={26} />
          <div>
            <div className="oc-eyebrow">AI Engine</div>
            <div className="oc-title">Market Prediction</div>
            <div className="oc-subtitle">Momentum-based signal analysis using live price, volume and trend data</div>
          </div>
        </div>

        {/* ── Search + Analyse ── */}
        <div className="oc-card oc-pop-2" style={{ padding: 22, marginBottom: 20 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 10, fontFamily: SF, color: "rgba(167,139,250,.6)" }}>
            Select Coin to Analyse
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <CoinSearch
              color="#a78bfa"
              coins={coins}
              selectedId={coinId}
              onSelect={setCoinId}
              placeholder="Search coin…"
            />
            <button onClick={analyze} disabled={analyzing} style={{
              flexShrink: 0, display: "flex", alignItems: "center", gap: 8,
              padding: "12px 22px", borderRadius: 12,
              cursor: analyzing ? "not-allowed" : "pointer",
              background: analyzing ? "rgba(167,139,250,.1)" : "linear-gradient(135deg,#a78bfa,#7c3aed)",
              border: "none", color: "white", fontFamily: SF, fontWeight: 700, fontSize: 13,
              boxShadow: analyzing ? "none" : "0 8px 24px rgba(124,58,237,.4)",
              transition: "all .2s", opacity: analyzing ? 0.6 : 1, whiteSpace: "nowrap",
            }}>
              <IcAI size={16} color="white" />
              {analyzing ? "Analysing…" : "Analyse"}
            </button>
          </div>
        </div>

        {/* ── Analysing spinner ── */}
        {analyzing && (
          <div className="oc-card oc-pop-2" style={{ padding: "56px 0", textAlign: "center", marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
              <NeonBox size={72} color="#a78bfa">
                <IcAI size={36} color="#a78bfa" />
              </NeonBox>
            </div>
            <div style={{ fontFamily: SF, fontWeight: 700, fontSize: 15, color: "rgba(167,139,250,.8)", marginBottom: 6 }}>
              Analysing market data…
            </div>
            <div style={{ fontFamily: SF, fontSize: 13, color: "rgba(180,220,255,.3)" }}>
              Scanning price momentum, volume signals &amp; trend
            </div>
          </div>
        )}

        {/* ── Result ── */}
        {result && sig && coin && (
          <>
            {/* Signal card */}
            <div className="oc-card oc-pop-2" style={{ padding: "32px 28px", marginBottom: 16, textAlign: "center" }}>
              {/* Coin info */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 28 }}>
                <img src={coin.image} alt="" style={{ width: 40, height: 40, borderRadius: "50%", border: `2px solid ${sig.color}55` }} onError={e => e.target.style.display = "none"} />
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontFamily: SF, fontWeight: 800, fontSize: 16, color: "white" }}>{coin.name}</div>
                  <div className="oc-mono" style={{ fontSize: 12, color: "rgba(180,220,255,.4)" }}>
                    {symbol}{coin.current_price?.toLocaleString(undefined,{maximumFractionDigits:2})}
                  </div>
                </div>
              </div>

              {/* Big signal badge */}
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
                <div style={{
                  display: "flex", alignItems: "center", gap: 14,
                  background: sig.bg, border: `1px solid ${sig.border}`,
                  borderRadius: 20, padding: "16px 36px",
                  boxShadow: `0 0 40px ${sig.color}28`,
                }}>
                  <sig.Icon size={36} color={sig.color} />
                  <span style={{ fontFamily: SF, fontWeight: 900, fontSize: 26, color: sig.color, letterSpacing: "-0.5px" }}>
                    {result.label}
                  </span>
                </div>
              </div>

              {/* Confidence bar */}
              <div style={{ marginBottom: 6, fontFamily: SF, fontSize: 12, color: "rgba(180,220,255,.45)" }}>Confidence</div>
              <div className="oc-mono" style={{ fontSize: 32, fontWeight: 700, color: sig.color, marginBottom: 14 }}>
                {result.confidence}%
              </div>
              <div style={{ maxWidth: 320, margin: "0 auto", height: 6, borderRadius: 3, background: "rgba(0,212,255,.08)", overflow: "hidden" }}>
                <div style={{
                  height: "100%", width: `${result.confidence}%`, borderRadius: 3,
                  background: `linear-gradient(90deg,${sig.color},${sig.color}88)`,
                  transition: "width 1s ease-out",
                }} />
              </div>
            </div>

            {/* Price targets */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 16 }}>
              {[
                { label: "24h Target", value: result.t24, pct: result.p24 * 0.4  },
                { label: "7d Target",  value: result.t7,  pct: result.p7  * 0.5  },
                { label: "30d Target", value: result.t30, pct: result.p7  * 1.05 },
              ].map(({ label, value, pct }) => {
                const up = pct >= 0;
                return (
                  <div key={label} className="oc-card oc-pop-3" style={{ padding: "18px 16px", textAlign: "center" }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(180,220,255,.4)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 8, fontFamily: SF }}>{label}</div>
                    <div className="oc-mono" style={{ fontSize: 15, fontWeight: 700, color: "white", marginBottom: 6 }}>
                      {symbol}{value.toLocaleString(undefined,{maximumFractionDigits:2})}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                      {up ? <IcArrowUp size={11} color="#00f5a0" /> : <IcArrowDown size={11} color="#ff4d6d" />}
                      <span style={{ fontFamily: SF, fontWeight: 700, fontSize: 12, color: up ? "#00f5a0" : "#ff4d6d" }}>
                        {up ? "+" : ""}{pct.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Technical indicators */}
            <div className="oc-card oc-pop-4" style={{ padding: "22px 20px", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
                <IcChart size={15} color="rgba(0,212,255,.5)" />
                <div className="oc-eyebrow" style={{ marginBottom: 0 }}>Technical Indicators</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { label: "24h Momentum", value: result.p24, max: 20 },
                  { label: "7d Trend",     value: result.p7,  max: 30 },
                  { label: "Volume Ratio", value: result.volRatio * 100, max: 20 },
                  { label: "Signal Score", value: ((result.score + 6) / 12) * 100, max: 100 },
                ].map(({ label, value, max }) => {
                  const pct = Math.min(Math.max((value / max) * 50 + 50, 5), 95);
                  const up  = value >= 0;
                  return (
                    <div key={label} style={{ padding: "14px 16px", background: "rgba(0,0,0,.2)", borderRadius: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                        <span style={{ fontFamily: SF, fontSize: 12, color: "rgba(180,220,255,.5)" }}>{label}</span>
                        <span className="oc-mono" style={{ fontSize: 12, fontWeight: 700, color: up ? "#00f5a0" : "#ff4d6d" }}>
                          {up && value !== 0 ? "+" : ""}{value.toFixed(2)}
                        </span>
                      </div>
                      <div style={{ height: 4, borderRadius: 2, background: "rgba(0,212,255,.08)", overflow: "hidden" }}>
                        <div style={{
                          height: "100%", width: `${pct}%`, borderRadius: 2,
                          background: up ? "linear-gradient(90deg,#00d4ff,#00f5a0)" : "linear-gradient(90deg,#ff4d6d,#ff8c00)",
                          transition: "width .8s ease-out",
                        }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Disclaimer */}
            <div style={{ padding: "14px 18px", background: "rgba(255,214,10,.05)", border: "1px solid rgba(255,214,10,.15)", borderRadius: 12, display: "flex", gap: 10, alignItems: "flex-start" }}>
              <IcShield size={15} color="#ffd60a" />
              <p style={{ fontFamily: SF, fontSize: 12, color: "rgba(180,220,255,.45)", margin: 0, lineHeight: 1.7 }}>
                This prediction is based on momentum indicators only and does not constitute financial advice. Crypto markets are highly volatile — always do your own research before investing.
              </p>
            </div>
          </>
        )}

        {/* ── Empty state ── */}
        {!result && !analyzing && (
          <div className="oc-card oc-pop-3" style={{ padding: "72px 0", textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
              <NeonAI sz={64} ic={30} />
            </div>
            <div style={{ fontFamily: SF, fontWeight: 700, fontSize: 16, color: "rgba(180,220,255,.4)", marginBottom: 8 }}>
              Ready to analyse
            </div>
            <div style={{ fontFamily: SF, fontSize: 13, color: "rgba(180,220,255,.25)" }}>
              Search for a coin above and hit Analyse to get your signal
            </div>
          </div>
        )}
      </div>
    </div>
  );
}