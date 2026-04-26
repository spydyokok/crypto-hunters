import React, { useState, useEffect } from "react";
import { CryptoState } from "../CryptoContext";

const STAKING_POOLS = [
  { id: "btc",  name: "Bitcoin",   symbol: "BTC",  image:"https://coin-images.coingecko.com/coins/images/1/small/bitcoin.png",    apy: 4.5,  lockDays: 30, minAmount: 0.001, risk: "Low",    color: "#f7931a" },
  { id: "eth",  name: "Ethereum",  symbol: "ETH",  image:"https://coin-images.coingecko.com/coins/images/279/small/ethereum.png",  apy: 6.8,  lockDays: 14, minAmount: 0.01,  risk: "Low",    color: "#627eea" },
  { id: "sol",  name: "Solana",    symbol: "SOL",  image:"https://coin-images.coingecko.com/coins/images/4128/small/solana.png",   apy: 12.5, lockDays: 7,  minAmount: 0.1,   risk: "Medium", color: "#9945ff" },
  { id: "bnb",  name: "BNB",       symbol: "BNB",  image:"https://coin-images.coingecko.com/coins/images/825/small/bnb-icon2_2x.png", apy: 9.2,lockDays:21,  minAmount: 0.05,  risk: "Medium", color: "#f3ba2f" },
  { id: "ada",  name: "Cardano",   symbol: "ADA",  image:"https://coin-images.coingecko.com/coins/images/975/small/cardano.png",   apy: 5.1,  lockDays: 14, minAmount: 10,    risk: "Low",    color: "#0033ad" },
  { id: "dot",  name: "Polkadot",  symbol: "DOT",  image:"https://coin-images.coingecko.com/coins/images/12171/small/polkadot.png", apy:14.2, lockDays: 28, minAmount: 1,     risk: "High",   color: "#e6007a" },
];

const riskColor = { Low: "#00f5a0", Medium: "#00d4ff", High: "#ff4d6d" };
const riskBg    = { Low: "rgba(0,245,160,0.1)", Medium: "rgba(0,212,255,0.1)", High: "rgba(255,77,109,0.1)" };

const S = {
  root: { minHeight:"100vh", background:"linear-gradient(180deg,#020917 0%,#071428 100%)", paddingTop:60, paddingBottom:60, color:"#e0f4ff", fontFamily:"'Rajdhani',sans-serif", position:"relative", overflow:"hidden" },
  wrap: { maxWidth:960, margin:"0 auto", padding:"0 24px", position:"relative", zIndex:1 },
  heading: { fontFamily:"'Orbitron',monospace", fontWeight:700, fontSize:28, color:"white", marginBottom:6 },
  sub: { color:"rgba(180,220,255,0.4)", fontSize:14, marginBottom:40 },
  grid: { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))", gap:20, marginBottom:40 },
  poolCard: { background:"#0a1f3d", border:"1px solid rgba(0,212,255,0.12)", borderRadius:20, padding:24, transition:"all 0.2s", cursor:"pointer" },
  apyBadge: { fontFamily:"'Orbitron',monospace", fontWeight:700, fontSize:22, marginBottom:4 },
  stakeBtn: { background:"linear-gradient(135deg,#00d4ff,#0066ff)", border:"none", borderRadius:10, padding:"11px 0", color:"white", fontFamily:"'Rajdhani',sans-serif", fontWeight:700, fontSize:14, cursor:"pointer", width:"100%", boxShadow:"0 4px 16px rgba(0,212,255,0.25)", transition:"all 0.2s", letterSpacing:"0.5px" },
  modal: { position:"fixed", inset:0, background:"rgba(2,9,23,0.9)", backdropFilter:"blur(12px)", zIndex:9999, display:"flex", alignItems:"center", justifyContent:"center", padding:24 },
  modalCard: { background:"#0a1f3d", border:"1px solid rgba(0,212,255,0.25)", borderRadius:24, padding:32, maxWidth:440, width:"100%", boxShadow:"0 20px 60px rgba(0,100,200,0.3)" },
  input: { width:"100%", background:"rgba(0,212,255,0.05)", border:"1px solid rgba(0,212,255,0.2)", borderRadius:12, padding:"13px 16px", color:"white", fontFamily:"'Orbitron',monospace", fontSize:18, fontWeight:700, outline:"none", boxSizing:"border-box", marginBottom:16 },
  activeCard: { background:"#071428", border:"1px solid rgba(0,212,255,0.2)", borderRadius:16, padding:20, marginBottom:12, display:"flex", alignItems:"center", gap:16 },
  progressBar: { height:6, borderRadius:3, background:"rgba(0,212,255,0.08)", overflow:"hidden", marginTop:8 },
};

export default function StakingPage() {
  const { portfolio, wallet, symbol } = CryptoState();

  const [stakes, setStakes]       = useState(() => JSON.parse(localStorage.getItem("stakes") || "[]"));
  const [selected, setSelected]   = useState(null);
  const [stakeAmt, setStakeAmt]   = useState("");
  const [totalRewards, setTotalRewards] = useState(0);

  useEffect(() => { localStorage.setItem("stakes", JSON.stringify(stakes)); }, [stakes]);

  // Compute accrued rewards
  useEffect(() => {
    const rewards = stakes.reduce((acc, s) => {
      const pool  = STAKING_POOLS.find((p) => p.id === s.poolId);
      if (!pool) return acc;
      const elapsed  = (Date.now() - s.startTime) / 1000 / 60 / 60 / 24; // days
      const daily    = pool.apy / 365 / 100;
      const reward   = s.amount * daily * elapsed;
      return acc + reward;
    }, 0);
    setTotalRewards(rewards);
  }, [stakes]);

  const handleStake = () => {
    if (!selected || !stakeAmt || parseFloat(stakeAmt) <= 0) return;
    const holding = portfolio[selected.id];
    const amt = parseFloat(stakeAmt);
    if (!holding || holding.amount < amt) return alert(`You don't have enough ${selected.symbol}!`);

    const newStake = {
      id: Date.now(),
      poolId: selected.id,
      symbol: selected.symbol,
      name: selected.name,
      image: selected.image,
      amount: amt,
      apy: selected.apy,
      lockDays: selected.lockDays,
      startTime: Date.now(),
      unlockTime: Date.now() + selected.lockDays * 24 * 60 * 60 * 1000,
      color: selected.color,
    };
    setStakes((prev) => [newStake, ...prev]);
    setSelected(null);
    setStakeAmt("");
  };

  const handleUnstake = (stakeId) => {
    const s = stakes.find((x) => x.id === stakeId);
    if (!s) return;
    const now = Date.now();
    if (now < s.unlockTime) {
      const daysLeft = Math.ceil((s.unlockTime - now) / 86400000);
      if (!window.confirm(`⚠️ Early unstake! ${daysLeft} days remaining. You will forfeit rewards. Continue?`)) return;
    }
    setStakes((prev) => prev.filter((x) => x.id !== stakeId));
  };

  const getElapsedPct = (s) => {
    const total  = s.unlockTime - s.startTime;
    const elapsed = Date.now() - s.startTime;
    return Math.min((elapsed / total) * 100, 100);
  };

  const getAccruedReward = (s) => {
    const elapsed = (Date.now() - s.startTime) / 86400000;
    return (s.amount * (s.apy / 365 / 100) * elapsed).toFixed(6);
  };

  const totalStaked = stakes.reduce((a, s) => a + s.amount, 0);

  return (
    <div style={S.root}>
      <div style={{ position:"absolute",top:"-20%",right:"-5%",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(0,102,255,0.07),transparent 70%)",pointerEvents:"none" }} />

      <div style={S.wrap}>
        <div style={S.heading}>💎 Staking</div>
        <div style={S.sub}>Stake your coins to earn passive APY rewards</div>

        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:40 }}>
          {[
            { label:"Total Staked Positions", value: stakes.length,          color:"#00d4ff", icon:"📊" },
            { label:"Accrued Rewards",         value: `${totalRewards.toFixed(4)} coins`, color:"#00f5a0", icon:"💰" },
            { label:"Avg APY",                 value: `${stakes.length ? (stakes.reduce((a,s)=>a+s.apy,0)/stakes.length).toFixed(1) : 0}%`, color:"#ffd60a", icon:"📈" },
          ].map((s) => (
            <div key={s.label} style={{ background:"#0a1f3d", border:"1px solid rgba(0,212,255,0.12)", borderRadius:16, padding:"18px 20px" }}>
              <div style={{ fontSize:22, marginBottom:4 }}>{s.icon}</div>
              <div style={{ fontFamily:"'Orbitron',monospace", fontWeight:700, fontSize:20, color:s.color }}>{s.value}</div>
              <div style={{ fontSize:11, color:"rgba(180,220,255,0.4)", textTransform:"uppercase", letterSpacing:"1px", marginTop:2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Staking Pools */}
        <div style={{ fontFamily:"'Orbitron',monospace", fontSize:14, color:"rgba(0,212,255,0.7)", letterSpacing:"2px", textTransform:"uppercase", marginBottom:16 }}>
          ◈ Available Pools
        </div>
        <div style={S.grid}>
          {STAKING_POOLS.map((pool) => (
            <div key={pool.id} style={S.poolCard}
              onMouseEnter={(e) => { e.currentTarget.style.background="#0f2a50"; e.currentTarget.style.borderColor=`${pool.color}40`; e.currentTarget.style.boxShadow=`0 0 20px ${pool.color}15`; }}
              onMouseLeave={(e) => { e.currentTarget.style.background="#0a1f3d"; e.currentTarget.style.borderColor="rgba(0,212,255,0.12)"; e.currentTarget.style.boxShadow="none"; }}
            >
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
                <img src={pool.image} alt={pool.name} style={{ width:44,height:44,borderRadius:"50%",border:`2px solid ${pool.color}40`, boxShadow:`0 0 12px ${pool.color}30` }} onError={(e)=>e.target.style.display="none"} />
                <div>
                  <div style={{ fontFamily:"'Orbitron',monospace", fontWeight:700, fontSize:16, color:"white" }}>{pool.name}</div>
                  <div style={{ fontSize:12, color:"rgba(180,220,255,0.4)" }}>{pool.symbol}</div>
                </div>
                <div style={{ marginLeft:"auto", background:riskBg[pool.risk], border:`1px solid ${riskColor[pool.risk]}40`, borderRadius:6, padding:"3px 10px", fontSize:10, fontWeight:700, color:riskColor[pool.risk], letterSpacing:"1px", textTransform:"uppercase" }}>
                  {pool.risk}
                </div>
              </div>

              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
                <div style={{ background:"rgba(0,0,0,0.2)", borderRadius:10, padding:"10px 12px" }}>
                  <div style={{ fontSize:10, color:"rgba(180,220,255,0.35)", textTransform:"uppercase", letterSpacing:"1px", marginBottom:4 }}>APY</div>
                  <div style={{ fontFamily:"'Orbitron',monospace", fontWeight:700, fontSize:20, color:"#00f5a0" }}>{pool.apy}%</div>
                </div>
                <div style={{ background:"rgba(0,0,0,0.2)", borderRadius:10, padding:"10px 12px" }}>
                  <div style={{ fontSize:10, color:"rgba(180,220,255,0.35)", textTransform:"uppercase", letterSpacing:"1px", marginBottom:4 }}>Lock Period</div>
                  <div style={{ fontFamily:"'Orbitron',monospace", fontWeight:700, fontSize:20, color:"#00d4ff" }}>{pool.lockDays}d</div>
                </div>
              </div>

              <div style={{ fontSize:12, color:"rgba(180,220,255,0.4)", marginBottom:14 }}>
                Min. stake: {pool.minAmount} {pool.symbol}
              </div>

              <button style={S.stakeBtn}
                onClick={() => setSelected(pool)}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow="0 6px 24px rgba(0,212,255,0.4)"; e.currentTarget.style.transform="translateY(-1px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow="0 4px 16px rgba(0,212,255,0.25)"; e.currentTarget.style.transform="translateY(0)"; }}
              >
                Stake {pool.symbol}
              </button>
            </div>
          ))}
        </div>

        {/* Active Stakes */}
        {stakes.length > 0 && (
          <>
            <div style={{ fontFamily:"'Orbitron',monospace", fontSize:14, color:"rgba(0,212,255,0.7)", letterSpacing:"2px", textTransform:"uppercase", marginBottom:16 }}>
              ◈ Your Active Stakes
            </div>
            {stakes.map((s) => {
              const pct      = getElapsedPct(s);
              const reward   = getAccruedReward(s);
              const unlocked = Date.now() >= s.unlockTime;
              const daysLeft = Math.max(0, Math.ceil((s.unlockTime - Date.now()) / 86400000));

              return (
                <div key={s.id} style={S.activeCard}>
                  <img src={s.image} alt={s.symbol} style={{ width:40,height:40,borderRadius:"50%",flexShrink:0 }} onError={(e)=>e.target.style.display="none"} />
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                      <span style={{ fontWeight:700, fontSize:15, color:"white" }}>{s.name}</span>
                      <span style={{ fontFamily:"'Orbitron',monospace", fontSize:12, color:"#00f5a0" }}>{s.apy}% APY</span>
                    </div>
                    <div style={{ fontSize:12, color:"rgba(180,220,255,0.5)", marginBottom:8 }}>
                      Staked: {s.amount} {s.symbol} · Reward: <span style={{ color:"#00f5a0" }}>+{reward} {s.symbol}</span>
                    </div>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"rgba(180,220,255,0.35)", marginBottom:4 }}>
                      <span>{pct.toFixed(0)}% complete</span>
                      <span>{unlocked ? "🟢 Unlocked!" : `${daysLeft}d remaining`}</span>
                    </div>
                    <div style={S.progressBar}>
                      <div style={{ height:"100%", width:`${pct}%`, background:`linear-gradient(90deg,${s.color},${s.color}88)`, borderRadius:3, transition:"width 1s" }} />
                    </div>
                  </div>
                  <button onClick={() => handleUnstake(s.id)} style={{
                    background: unlocked ? "linear-gradient(135deg,#00d4ff,#0066ff)" : "rgba(255,77,109,0.1)",
                    border: `1px solid ${unlocked ? "transparent" : "rgba(255,77,109,0.3)"}`,
                    borderRadius: 10, padding:"8px 14px",
                    color: unlocked ? "white" : "#ff4d6d",
                    fontFamily:"'Rajdhani',sans-serif", fontWeight:700, fontSize:13,
                    cursor:"pointer", flexShrink:0, whiteSpace:"nowrap",
                  }}>
                    {unlocked ? "Unstake ✓" : "⚠ Early"}
                  </button>
                </div>
              );
            })}
          </>
        )}
      </div>

      {/* Stake Modal */}
      {selected && (
        <div style={S.modal} onClick={(e) => e.target === e.currentTarget && setSelected(null)}>
          <div style={S.modalCard}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:24 }}>
              <img src={selected.image} alt={selected.name} style={{ width:48,height:48,borderRadius:"50%",border:`2px solid ${selected.color}` }} />
              <div>
                <div style={{ fontFamily:"'Orbitron',monospace", fontWeight:700, fontSize:18, color:"white" }}>Stake {selected.name}</div>
                <div style={{ color:"rgba(180,220,255,0.4)", fontSize:13 }}>{selected.apy}% APY · {selected.lockDays} day lock</div>
              </div>
              <button onClick={() => setSelected(null)} style={{ marginLeft:"auto", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"50%", width:32,height:32, cursor:"pointer", color:"rgba(255,255,255,0.5)", fontSize:14 }}>✕</button>
            </div>

            <div style={{ fontSize:11, color:"rgba(0,212,255,0.6)", textTransform:"uppercase", letterSpacing:"1.5px", marginBottom:8 }}>
              Amount to stake ({selected.symbol})
            </div>
            <input
              style={S.input}
              type="number"
              placeholder={`Min: ${selected.minAmount}`}
              value={stakeAmt}
              onChange={(e) => setStakeAmt(e.target.value)}
            />

            {/* Preview */}
            {stakeAmt && parseFloat(stakeAmt) > 0 && (
              <div style={{ background:"rgba(0,212,255,0.05)", border:"1px solid rgba(0,212,255,0.15)", borderRadius:12, padding:"14px 16px", marginBottom:16 }}>
                {[
                  ["Lock Period",   `${selected.lockDays} days`],
                  ["Est. Reward",   `${(parseFloat(stakeAmt) * selected.apy / 100 * selected.lockDays / 365).toFixed(6)} ${selected.symbol}`],
                  ["APY",           `${selected.apy}%`],
                ].map(([l, v]) => (
                  <div key={l} style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:6 }}>
                    <span style={{ color:"rgba(180,220,255,0.45)" }}>{l}</span>
                    <span style={{ color:"#00d4ff", fontWeight:700, fontFamily:"'Space Mono',monospace", fontSize:12 }}>{v}</span>
                  </div>
                ))}
              </div>
            )}

            <button style={S.stakeBtn} onClick={handleStake}
              disabled={!stakeAmt || parseFloat(stakeAmt) < selected.minAmount}
            >
              Confirm Stake
            </button>
            <div style={{ fontSize:11, color:"rgba(180,220,255,0.3)", textAlign:"center", marginTop:10 }}>
              ⚠ Staked coins are locked for {selected.lockDays} days. Early withdrawal forfeits rewards.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}