import React, { useState, useEffect } from "react";
import { CryptoState } from "../CryptoContext";

const CHALLENGES = [
  { id: 1, title: "Bull Run Rookie",      desc: "Grow your wallet by 10% in 7 days",    target: 1.10, days: 7,  reward: 500,  icon: "🚀", difficulty: "Easy"   },
  { id: 2, title: "Diamond Hands",        desc: "Hold BTC for 3 days without selling",  target: null, days: 3,  reward: 800,  icon: "💎", difficulty: "Easy"   },
  { id: 3, title: "Day Trader",           desc: "Complete 10 trades in 24 hours",        target: null, days: 1,  reward: 1200, icon: "⚡", difficulty: "Medium" },
  { id: 4, title: "Diversify or Die",     desc: "Hold 5 different coins at once",        target: null, days: 5,  reward: 1500, icon: "🌊", difficulty: "Medium" },
  { id: 5, title: "Market Wizard",        desc: "Grow your wallet by 25% in 14 days",   target: 1.25, days: 14, reward: 3000, icon: "🔮", difficulty: "Hard"   },
  { id: 6, title: "Whale Status",         desc: "Achieve a portfolio value over ₹50,000",target: null, days: 30, reward: 5000, icon: "🐋", difficulty: "Hard"   },
];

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
  wrap: { maxWidth: 960, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 },
  heading: { fontFamily: "'Orbitron',monospace", fontWeight: 700, fontSize: 28, color: "white", marginBottom: 6 },
  sub: { color: "rgba(180,220,255,0.4)", fontSize: 14, marginBottom: 40 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 },
  card: {
    background: "#0a1f3d",
    border: "1px solid rgba(0,212,255,0.12)",
    borderRadius: 20,
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 12,
    transition: "all 0.2s",
    position: "relative",
    overflow: "hidden",
  },
  diffBadge: {
    borderRadius: 6,
    padding: "2px 10px",
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "1px",
    textTransform: "uppercase",
    display: "inline-block",
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    background: "rgba(0,212,255,0.1)",
    overflow: "hidden",
    marginTop: 4,
  },
  statsRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 12,
    marginBottom: 40,
  },
  statCard: {
    background: "#0a1f3d",
    border: "1px solid rgba(0,212,255,0.12)",
    borderRadius: 16,
    padding: "18px 20px",
  },
  claimBtn: {
    background: "linear-gradient(135deg,#00d4ff,#0066ff)",
    border: "none",
    borderRadius: 10,
    padding: "10px 0",
    color: "white",
    fontFamily: "'Rajdhani',sans-serif",
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    width: "100%",
    letterSpacing: "0.5px",
    boxShadow: "0 4px 16px rgba(0,212,255,0.25)",
    transition: "all 0.2s",
  },
  startBtn: {
    background: "rgba(0,212,255,0.08)",
    border: "1px solid rgba(0,212,255,0.25)",
    borderRadius: 10,
    padding: "10px 0",
    color: "#00d4ff",
    fontFamily: "'Rajdhani',sans-serif",
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    width: "100%",
    letterSpacing: "0.5px",
    transition: "all 0.2s",
  },
};

const diffColor = { Easy:"#00f5a0", Medium:"#00d4ff", Hard:"#ff4d6d" };
const diffBg    = { Easy:"rgba(0,245,160,0.12)", Medium:"rgba(0,212,255,0.12)", Hard:"rgba(255,77,109,0.12)" };

export default function ChallengesPage() {
  const { wallet, portfolio, transactions, symbol, STARTING_BALANCE } = CryptoState();

  const [started, setStarted]     = useState(() => JSON.parse(localStorage.getItem("challenges_started") || "{}"));
  const [completed, setCompleted] = useState(() => JSON.parse(localStorage.getItem("challenges_completed") || "{}"));
  const [points, setPoints]       = useState(() => parseInt(localStorage.getItem("challenge_points") || "0"));

  useEffect(() => { localStorage.setItem("challenges_started",   JSON.stringify(started));   }, [started]);
  useEffect(() => { localStorage.setItem("challenges_completed", JSON.stringify(completed)); }, [completed]);
  useEffect(() => { localStorage.setItem("challenge_points",     String(points));            }, [points]);

  const coinCount      = Object.keys(portfolio).length;
  const totalTxns      = transactions.length;
  const portfolioValue = wallet;
  const growth         = STARTING_BALANCE > 0 ? wallet / STARTING_BALANCE : 1;

  const getProgress = (ch) => {
    if (ch.id === 1) return Math.min((growth - 1) / 0.10 * 100, 100);
    if (ch.id === 3) return Math.min(totalTxns / 10 * 100, 100);
    if (ch.id === 4) return Math.min(coinCount / 5 * 100, 100);
    if (ch.id === 5) return Math.min((growth - 1) / 0.25 * 100, 100);
    if (ch.id === 6) return Math.min(portfolioValue / 50000 * 100, 100);
    return started[ch.id] ? 50 : 0;
  };

  const isCompleted = (ch) => {
    const p = getProgress(ch);
    return p >= 100;
  };

  const handleClaim = (ch) => {
    if (!completed[ch.id] && isCompleted(ch)) {
      setCompleted((prev) => ({ ...prev, [ch.id]: true }));
      setPoints((prev) => prev + ch.reward);
    }
  };

  const totalCompleted = CHALLENGES.filter((ch) => isCompleted(ch)).length;

  return (
    <div style={S.root}>
      <div style={{ position:"absolute",top:"-15%",left:"50%",transform:"translateX(-50%)",width:600,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(0,102,255,0.07),transparent 70%)",pointerEvents:"none" }} />

      <div style={S.wrap}>
        <div style={S.heading}>🎮 Trading Challenges</div>
        <div style={S.sub}>Complete challenges to earn XP points and prove your trading skills</div>

        {/* Stats */}
        <div style={S.statsRow}>
          {[
            { label:"Total XP",      value: points,          color:"#00d4ff", icon:"⭐" },
            { label:"Completed",     value: `${totalCompleted}/${CHALLENGES.length}`, color:"#00f5a0", icon:"✅" },
            { label:"Your Trades",   value: totalTxns,       color:"#ffd60a", icon:"⚡" },
          ].map((s) => (
            <div key={s.label} style={S.statCard}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontFamily:"'Orbitron',monospace", fontWeight:700, fontSize:22, color:s.color }}>{s.value}</div>
              <div style={{ fontSize:11, color:"rgba(180,220,255,0.4)", textTransform:"uppercase", letterSpacing:"1px", marginTop:2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Challenges grid */}
        <div style={S.grid}>
          {CHALLENGES.map((ch) => {
            const prog  = getProgress(ch);
            const done  = isCompleted(ch);
            const claimed = completed[ch.id];
            const isStarted = started[ch.id];

            return (
              <div key={ch.id} style={{
                ...S.card,
                borderColor: done ? `${diffColor[ch.difficulty]}40` : "rgba(0,212,255,0.12)",
                boxShadow: done ? `0 0 20px ${diffColor[ch.difficulty]}20` : "none",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.background="#0f2a50"; e.currentTarget.style.transform="translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background="#0a1f3d"; e.currentTarget.style.transform="translateY(0)"; }}
              >
                {/* Claimed overlay */}
                {claimed && (
                  <div style={{ position:"absolute",top:12,right:12,background:"rgba(0,245,160,0.15)",border:"1px solid rgba(0,245,160,0.3)",borderRadius:6,padding:"2px 8px",fontSize:10,fontWeight:700,color:"#00f5a0",letterSpacing:"1px" }}>
                    CLAIMED
                  </div>
                )}

                <div style={{ fontSize: 36 }}>{ch.icon}</div>

                <div>
                  <span style={{ ...S.diffBadge, background:diffBg[ch.difficulty], color:diffColor[ch.difficulty], border:`1px solid ${diffColor[ch.difficulty]}40` }}>
                    {ch.difficulty}
                  </span>
                </div>

                <div style={{ fontFamily:"'Orbitron',monospace", fontWeight:700, fontSize:16, color:"white" }}>{ch.title}</div>
                <div style={{ fontSize:13, color:"rgba(180,220,255,0.55)", lineHeight:1.5 }}>{ch.desc}</div>

                {/* Progress */}
                <div>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, marginBottom:6 }}>
                    <span style={{ color:"rgba(180,220,255,0.4)" }}>Progress</span>
                    <span style={{ color:diffColor[ch.difficulty], fontWeight:700 }}>{Math.round(prog)}%</span>
                  </div>
                  <div style={S.progressBar}>
                    <div style={{ height:"100%", width:`${prog}%`, background:`linear-gradient(90deg,${diffColor[ch.difficulty]},${diffColor[ch.difficulty]}88)`, borderRadius:3, transition:"width 0.5s" }} />
                  </div>
                </div>

                {/* Reward */}
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <div>
                    <div style={{ fontSize:10, color:"rgba(180,220,255,0.35)", textTransform:"uppercase", letterSpacing:"1px" }}>Reward</div>
                    <div style={{ fontFamily:"'Orbitron',monospace", fontWeight:700, fontSize:16, color:"#ffd60a" }}>⭐ {ch.reward} XP</div>
                  </div>
                  <div style={{ fontSize:11, color:"rgba(180,220,255,0.35)" }}>{ch.days}d</div>
                </div>

                {/* Action button */}
                {claimed ? (
                  <button style={{ ...S.claimBtn, opacity:0.5, cursor:"default" }} disabled>✓ Claimed</button>
                ) : done ? (
                  <button style={S.claimBtn} onClick={() => handleClaim(ch)}>🎉 Claim {ch.reward} XP</button>
                ) : isStarted ? (
                  <button style={{ ...S.startBtn, cursor:"default" }}>⏳ In Progress</button>
                ) : (
                  <button style={S.startBtn} onClick={() => setStarted((prev) => ({ ...prev, [ch.id]: true }))}
                    onMouseEnter={(e) => { e.currentTarget.style.background="rgba(0,212,255,0.15)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background="rgba(0,212,255,0.08)"; }}
                  >Accept Challenge</button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}