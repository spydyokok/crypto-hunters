import React, { useState, useEffect } from "react";
import axios from "axios";
import { useHistory } from "react-router-dom";
import { CoinList } from "../config/api";
import { CryptoState } from "../CryptoContext";

const S = {
  root: {
    minHeight: "100vh",
    background: "linear-gradient(180deg,#020917 0%,#071428 100%)",
    paddingTop: 60,
    paddingBottom: 60,
    color: "#e0f4ff",
    fontFamily: "'Rajdhani',sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  wrap: { maxWidth: 900, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 },
  heading: { fontFamily: "'Orbitron',monospace", fontWeight: 700, fontSize: 28, color: "white", marginBottom: 6 },
  sub: { color: "rgba(180,220,255,0.4)", fontSize: 14, marginBottom: 40 },
  podium: { display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 16, marginBottom: 40 },
  card: {
    background: "#0a1f3d",
    border: "1px solid rgba(0,212,255,0.12)",
    borderRadius: 16,
    padding: "24px 20px",
    marginBottom: 10,
    display: "flex",
    alignItems: "center",
    gap: 16,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  rankBadge: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Orbitron',monospace",
    fontWeight: 700,
    fontSize: 14,
    flexShrink: 0,
  },
  filterRow: { display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" },
  filterBtn: {
    background: "rgba(0,212,255,0.05)",
    border: "1px solid rgba(0,212,255,0.2)",
    borderRadius: 20,
    padding: "6px 18px",
    color: "rgba(180,220,255,0.6)",
    fontFamily: "'Rajdhani',sans-serif",
    fontWeight: 700,
    fontSize: 13,
    cursor: "pointer",
    transition: "all 0.2s",
    letterSpacing: "0.5px",
  },
};

export default function LeaderboardPage() {
  const { currency, symbol } = CryptoState();
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("gainers");
  const history = useHistory();

  useEffect(() => {
    setLoading(true);
    axios.get(CoinList(currency)).then((r) => {
      setCoins(r.data || []);
      setLoading(false);
    });
  }, [currency]);

  const sorted = [...coins].sort((a, b) => {
    if (filter === "gainers") return (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0);
    if (filter === "losers") return (a.price_change_percentage_24h || 0) - (b.price_change_percentage_24h || 0);
    if (filter === "volume") return (b.total_volume || 0) - (a.total_volume || 0);
    if (filter === "mcap") return (b.market_cap || 0) - (a.market_cap || 0);
    return 0;
  }).slice(0, 20);

  const top3 = sorted.slice(0, 3);
  const rest = sorted.slice(3);

  const MEDALS = [
    { bg: "linear-gradient(135deg,#ffd700,#ff8c00)", color: "#000", label: "🥇" },
    { bg: "linear-gradient(135deg,#c0c0c0,#888)", color: "#000", label: "🥈" },
    { bg: "linear-gradient(135deg,#cd7f32,#8b4513)", color: "#fff", label: "🥉" },
  ];
  const PODIUM_H = [180, 220, 160];
  const PODIUM_ORDER = [1, 0, 2]; // 2nd, 1st, 3rd

  const FILTERS = [
    { key: "gainers", label: "🚀 Top Gainers" },
    { key: "losers", label: "📉 Top Losers" },
    { key: "volume", label: "💧 Most Volume" },
    { key: "mcap", label: "🏛 Market Cap" },
  ];

  return (
    <div style={S.root}>
      {/* BG decoration */}
      <div style={{ position: "absolute", top: "-20%", right: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,102,255,0.06),transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,212,255,0.05),transparent 70%)", pointerEvents: "none" }} />

      <div style={S.wrap}>
        <div style={S.heading}>🏆 Leaderboard</div>
        <div style={S.sub}>Top performing coins ranked live</div>

        {/* Filters */}
        <div style={S.filterRow}>
          {FILTERS.map((f) => (
            <button key={f.key} style={{
              ...S.filterBtn,
              ...(filter === f.key ? {
                background: "rgba(0,212,255,0.15)",
                borderColor: "#00d4ff",
                color: "#00d4ff",
                boxShadow: "0 0 12px rgba(0,212,255,0.2)",
              } : {}),
            }} onClick={() => setFilter(f.key)}>{f.label}</button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "rgba(180,220,255,0.3)" }}>Loading leaderboard...</div>
        ) : (
          <>
            {/* Podium */}
            {filter === "gainers" && top3.length === 3 && (
              <div style={S.podium}>
                {PODIUM_ORDER.map((idx) => {
                  const coin = top3[idx];
                  const medal = MEDALS[idx];
                  const h = PODIUM_H[idx];
                  return (
                    <div key={coin.id} onClick={() => history.push(`/coins/${coin.id}`)}
                      style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}>
                      <img src={coin.image} alt={coin.name} style={{ width: idx === 0 ? 56 : 44, height: idx === 0 ? 56 : 44, borderRadius: "50%", border: `2px solid ${medal.bg.includes("ffd700") ? "#ffd700" : medal.bg.includes("c0c0") ? "#c0c0c0" : "#cd7f32"}`, marginBottom: 8, boxShadow: `0 0 16px ${medal.bg.includes("ffd700") ? "rgba(255,215,0,0.4)" : medal.bg.includes("c0c0") ? "rgba(192,192,192,0.3)" : "rgba(205,127,50,0.3)"}` }} />
                      <div style={{ fontSize: idx === 0 ? 18 : 14, fontFamily: "'Orbitron',monospace", fontWeight: 700, color: "white", marginBottom: 4 }}>{coin.symbol.toUpperCase()}</div>
                      <div style={{ fontSize: 13, color: "#00f5a0", fontWeight: 700, marginBottom: 8 }}>
                        +{(coin.price_change_percentage_24h || 0).toFixed(2)}%
                      </div>
                      <div style={{
                        width: idx === 0 ? 120 : 100,
                        height: h,
                        background: medal.bg,
                        borderRadius: "12px 12px 0 0",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 28,
                      }}>{medal.label}</div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Table */}
            {rest.map((coin, i) => {
              const pct = coin.price_change_percentage_24h || 0;
              const profit = pct >= 0;
              return (
                <div key={coin.id} style={S.card}
                  onClick={() => history.push(`/coins/${coin.id}`)}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#0f2a50"; e.currentTarget.style.borderColor = "rgba(0,212,255,0.35)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#0a1f3d"; e.currentTarget.style.borderColor = "rgba(0,212,255,0.12)"; }}
                >
                  <span style={{ fontFamily: "'Orbitron',monospace", fontWeight: 700, fontSize: 13, color: "rgba(180,220,255,0.4)", width: 28, textAlign: "right", flexShrink: 0 }}>
                    #{i + 4}
                  </span>
                  <img src={coin.image} alt={coin.name} style={{ width: 36, height: 36, borderRadius: "50%", flexShrink: 0 }} onError={(e) => e.target.style.display = "none"} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, color: "white" }}>{coin.name}</div>
                    <div style={{ fontSize: 12, color: "rgba(180,220,255,0.4)" }}>{coin.symbol.toUpperCase()}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 13, fontWeight: 700, color: "white" }}>
                      {symbol}{coin.current_price?.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: profit ? "#00f5a0" : "#ff4d6d" }}>
                      {profit ? "+" : ""}{pct.toFixed(2)}%
                    </div>
                  </div>
                  <div style={{ textAlign: "right", minWidth: 80 }}>
                    <div style={{ fontSize: 11, color: "rgba(180,220,255,0.35)" }}>Vol</div>
                    <div style={{ fontSize: 12, color: "rgba(180,220,255,0.6)", fontFamily: "'Space Mono',monospace" }}>
                      {symbol}{((coin.total_volume || 0) / 1e6).toFixed(0)}M
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}