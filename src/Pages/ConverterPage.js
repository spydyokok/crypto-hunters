import React, { useState, useEffect } from "react";
import axios from "axios";
import { CoinList } from "../config/api";
import { CryptoState } from "../CryptoContext";

const S = {
  root: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #020917 0%, #071428 100%)",
    paddingTop: 60,
    paddingBottom: 60,
    color: "#e0f4ff",
    fontFamily: "'Rajdhani', sans-serif",
  },
  wrap: { maxWidth: 700, margin: "0 auto", padding: "0 24px" },
  heading: {
    fontFamily: "'Orbitron', monospace",
    fontWeight: 700,
    fontSize: 28,
    color: "white",
    marginBottom: 6,
    letterSpacing: "1px",
  },
  sub: { color: "rgba(180,220,255,0.4)", fontSize: 14, marginBottom: 40 },
  card: {
    background: "#0a1f3d",
    border: "1px solid rgba(0,212,255,0.15)",
    borderRadius: 20,
    padding: 32,
    marginBottom: 20,
    boxShadow: "0 8px 40px rgba(0,100,200,0.15)",
  },
  label: {
    fontSize: 11,
    color: "rgba(0,212,255,0.6)",
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    marginBottom: 8,
    fontFamily: "'Space Mono', monospace",
  },
  inputRow: { display: "flex", gap: 12, marginBottom: 20, alignItems: "center" },
  input: {
    flex: 1,
    background: "rgba(0,212,255,0.05)",
    border: "1px solid rgba(0,212,255,0.2)",
    borderRadius: 12,
    padding: "14px 18px",
    color: "white",
    fontFamily: "'Orbitron', monospace",
    fontSize: 22,
    fontWeight: 700,
    outline: "none",
    width: "100%",
    transition: "border-color 0.2s",
  },
  select: {
    background: "#071428",
    border: "1px solid rgba(0,212,255,0.25)",
    borderRadius: 12,
    padding: "14px 14px",
    color: "#00d4ff",
    fontFamily: "'Rajdhani', sans-serif",
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    outline: "none",
    minWidth: 140,
  },
  swapBtn: {
    width: 44,
    height: 44,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #0066ff, #00d4ff)",
    border: "none",
    color: "white",
    fontSize: 20,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 0 20px rgba(0,212,255,0.4)",
    flexShrink: 0,
    transition: "transform 0.3s",
  },
  resultBox: {
    background: "linear-gradient(135deg, rgba(0,212,255,0.08), rgba(0,102,255,0.08))",
    border: "1px solid rgba(0,212,255,0.25)",
    borderRadius: 16,
    padding: "20px 24px",
    textAlign: "center",
    marginTop: 8,
  },
  resultValue: {
    fontFamily: "'Orbitron', monospace",
    fontSize: 32,
    fontWeight: 700,
    color: "#00d4ff",
    marginBottom: 4,
  },
  resultLabel: { color: "rgba(180,220,255,0.5)", fontSize: 13 },
  rateRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 20,
    padding: "14px 18px",
    background: "rgba(0,0,0,0.2)",
    borderRadius: 12,
    fontSize: 13,
  },
  popularGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 10,
    marginTop: 20,
  },
  popularBtn: {
    background: "rgba(0,212,255,0.05)",
    border: "1px solid rgba(0,212,255,0.15)",
    borderRadius: 10,
    padding: "10px 8px",
    cursor: "pointer",
    textAlign: "center",
    transition: "all 0.2s",
    color: "white",
  },
};

export default function ConverterPage() {
  const { symbol, currency } = CryptoState();
  const [coins, setCoins] = useState([]);
  const [fromCoin, setFromCoin] = useState("bitcoin");
  const [toCoin, setToCoin] = useState("ethereum");
  const [amount, setAmount] = useState("1");
  const [swapped, setSwapped] = useState(false);

  useEffect(() => {
    axios.get(CoinList(currency)).then((r) => setCoins((r.data || []).slice(0, 50)));
  }, [currency]);

  const getPrice = (id) => coins.find((c) => c.id === id)?.current_price ?? 0;
  const fromPrice = getPrice(fromCoin);
  const toPrice   = getPrice(toCoin);
  const result    = toPrice > 0 ? (parseFloat(amount || 0) * fromPrice) / toPrice : 0;
  const rate      = toPrice > 0 ? fromPrice / toPrice : 0;

  const fromData = coins.find((c) => c.id === fromCoin);
  const toData   = coins.find((c) => c.id === toCoin);

  const handleSwap = () => {
    setFromCoin(toCoin);
    setToCoin(fromCoin);
    setSwapped(!swapped);
  };

  const POPULAR = [
    ["bitcoin", "ethereum"], ["bitcoin", "solana"],
    ["ethereum", "binancecoin"], ["solana", "cardano"],
    ["ripple", "dogecoin"], ["ethereum", "solana"],
  ];

  return (
    <div style={S.root}>
      <div style={S.wrap}>
        <div style={S.heading}>💱 Crypto Converter</div>
        <div style={S.sub}>Real-time conversion between any two coins</div>

        <div style={S.card}>
          {/* FROM */}
          <div style={S.label}>From</div>
          <div style={S.inputRow}>
            <input
              style={S.input}
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
            />
            <select
              style={S.select}
              value={fromCoin}
              onChange={(e) => setFromCoin(e.target.value)}
            >
              {coins.map((c) => (
                <option key={c.id} value={c.id}>{c.symbol.toUpperCase()} — {c.name}</option>
              ))}
            </select>
          </div>

          {/* SWAP */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <button style={S.swapBtn} onClick={handleSwap}
              onMouseEnter={(e) => e.currentTarget.style.transform = "rotate(180deg)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "rotate(0deg)"}
            >⇅</button>
          </div>

          {/* TO */}
          <div style={S.label}>To</div>
          <div style={S.inputRow}>
            <input
              style={{ ...S.input, color: "#00d4ff" }}
              type="text"
              value={result.toFixed(6)}
              readOnly
            />
            <select
              style={S.select}
              value={toCoin}
              onChange={(e) => setToCoin(e.target.value)}
            >
              {coins.map((c) => (
                <option key={c.id} value={c.id}>{c.symbol.toUpperCase()} — {c.name}</option>
              ))}
            </select>
          </div>

          {/* Result */}
          <div style={S.resultBox}>
            <div style={S.resultValue}>
              {amount} {fromData?.symbol?.toUpperCase()} = {result.toFixed(6)} {toData?.symbol?.toUpperCase()}
            </div>
            <div style={S.resultLabel}>
              {symbol}{(parseFloat(amount || 0) * fromPrice).toLocaleString(undefined, { maximumFractionDigits: 2 })} total value
            </div>
          </div>

          {/* Rate */}
          <div style={S.rateRow}>
            <span style={{ color: "rgba(180,220,255,0.5)" }}>Exchange Rate</span>
            <span style={{ color: "#00d4ff", fontFamily: "'Space Mono', monospace", fontSize: 12 }}>
              1 {fromData?.symbol?.toUpperCase()} = {rate.toFixed(6)} {toData?.symbol?.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Popular pairs */}
        <div style={{ ...S.card, padding: 24 }}>
          <div style={S.label}>Popular Pairs</div>
          <div style={S.popularGrid}>
            {POPULAR.map(([a, b], i) => {
              const aC = coins.find((c) => c.id === a);
              const bC = coins.find((c) => c.id === b);
              if (!aC || !bC) return null;
              return (
                <button
                  key={i}
                  style={S.popularBtn}
                  onClick={() => { setFromCoin(a); setToCoin(b); setAmount("1"); }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(0,212,255,0.12)";
                    e.currentTarget.style.borderColor = "rgba(0,212,255,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(0,212,255,0.05)";
                    e.currentTarget.style.borderColor = "rgba(0,212,255,0.15)";
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 4 }}>
                    <img src={aC.image} alt="" style={{ width: 20, height: 20, borderRadius: "50%" }} />
                    <span style={{ fontSize: 12, color: "rgba(180,220,255,0.5)" }}>→</span>
                    <img src={bC.image} alt="" style={{ width: 20, height: 20, borderRadius: "50%" }} />
                  </div>
                  <div style={{ fontSize: 12, fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, color: "#00d4ff" }}>
                    {aC.symbol.toUpperCase()}/{bC.symbol.toUpperCase()}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}