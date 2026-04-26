import React, { useEffect, useState } from "react";
import axios from "axios";
import OceanBackground from "../components/OceanBackground";
import { NeonPortfolio, IcPortfolio, IcWallet, IcChart, IcArrowUp, IcArrowDown } from "../components/NeonIcons";
import { CryptoState } from "../CryptoContext";

const TH = ({ ch, right }) => (
  <th style={{ fontFamily:"-apple-system, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', BlinkMacSystemFont, system-ui, sans-serif", fontWeight:700, fontSize:11, color:"rgba(0,212,255,.55)",
    textTransform:"uppercase", letterSpacing:"1px", padding:"14px 16px",
    borderBottom:"1px solid rgba(0,212,255,.12)", background:"rgba(7,20,40,.9)",
    textAlign: right ? "right" : "left", whiteSpace:"nowrap" }}>{ch}</th>
);
const TD = ({ children, right, mono, color, small }) => (
  <td style={{ fontFamily: mono ? "'Space Mono',monospace" : "-apple-system, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', BlinkMacSystemFont, system-ui, sans-serif",
    fontSize: small ? 11 : 13, color: color || "#e0f4ff", padding: "13px 16px",
    borderBottom: "1px solid rgba(0,212,255,.06)", verticalAlign: "middle",
    textAlign: right ? "right" : "left", fontWeight: mono ? 700 : 400 }}>{children}</td>
);

export default function PortfolioPage() {
  const { wallet, portfolio, transactions, symbol, currency, STARTING_BALANCE } = CryptoState();
  const [prices, setPrices]   = useState({});
  const [loading, setLoading] = useState(false);
  const coinIds = Object.keys(portfolio || {});

  useEffect(() => {
    if (!coinIds.length) return;
    setLoading(true);
    axios.get(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&ids=${coinIds.join(",")}&order=market_cap_desc&sparkline=false&x_cg_demo_api_key=CG-m8TNuKK1NZTruKNCABAMb6ad`)
      .then(r => { const m = {}; r.data.forEach(c => (m[c.id] = c.current_price)); setPrices(m); setLoading(false); })
      .catch(() => setLoading(false));
  }, [currency, coinIds.join(",")]);

  const portfolioVal = coinIds.reduce((a, id) => a + (portfolio[id]?.amount ?? 0) * (prices[id] ?? portfolio[id]?.avgBuyPrice ?? 0), 0);
  const totalVal  = wallet + portfolioVal;
  const pnl       = totalVal - STARTING_BALANCE;
  const pnlPct    = STARTING_BALANCE > 0 ? ((pnl / STARTING_BALANCE) * 100).toFixed(2) : "0.00";
  const pnlUp     = pnl >= 0;

  return (
    <div className="ocean-page">
      <OceanBackground />
      <div className="ocean-content" style={{ maxWidth: 1100, margin: "0 auto", padding: "52px 24px 80px" }}>

        {/* ── Header ── */}
        <div className="oc-pop-1" style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 40 }}>
          <NeonPortfolio sz={56} ic={26} />
          <div>
            <div className="oc-eyebrow">Dashboard</div>
            <div className="oc-title">My Portfolio</div>
            <div className="oc-subtitle">Real-time holdings, P&amp;L tracking and complete transaction history</div>
          </div>
        </div>

        {/* ── Stat cards ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 14, marginBottom: 40 }}>
          {[
            { label: "Total Value",  value: `${symbol}${totalVal.toLocaleString(undefined,{maximumFractionDigits:2})}`,    color: "#00d4ff", Icon: IcWallet,                           cls: "oc-pop-1" },
            { label: "Cash Balance", value: `${symbol}${wallet.toLocaleString(undefined,{maximumFractionDigits:2})}`,      color: "#e0f4ff", Icon: IcWallet,                           cls: "oc-pop-2" },
            { label: "Invested",     value: `${symbol}${portfolioVal.toLocaleString(undefined,{maximumFractionDigits:2})}`,color: "#e0f4ff", Icon: IcChart,                            cls: "oc-pop-3" },
            { label: "Total P&L",    value: `${pnlUp ? "+" : ""}${symbol}${Math.abs(pnl).toFixed(2)}`,                    color: pnlUp ? "#00f5a0" : "#ff4d6d", Icon: pnlUp ? IcArrowUp : IcArrowDown, cls: "oc-pop-4" },
          ].map(s => (
            <div key={s.label} className={`oc-card ${s.cls}`} style={{ padding: "20px 22px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <s.Icon size={16} color={s.color} />
                <span style={{ fontSize: 10, fontWeight: 600, color: "rgba(180,220,255,.4)", textTransform: "uppercase", letterSpacing: "1.2px" }}>{s.label}</span>
              </div>
              <div className="oc-mono" style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.value}</div>
              {s.label === "Total P&L" && (
                <div style={{ fontSize: 11, color: pnlUp ? "rgba(0,245,160,.55)" : "rgba(255,77,109,.55)", marginTop: 4 }}>
                  {pnlUp ? "+" : ""}{pnlPct}%
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── Holdings section header ── */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <IcPortfolio size={15} color="rgba(0,212,255,.5)" />
          <div className="oc-eyebrow" style={{ marginBottom: 0 }}>Holdings</div>
        </div>
        {loading && (
          <div style={{ height: 3, background: "linear-gradient(90deg,#00d4ff,#0066ff)", borderRadius: 2, marginBottom: 12 }} />
        )}

        {/* ── Holdings table ── */}
        <div className="oc-card oc-pop-2" style={{ overflow: "hidden", padding: 0, marginBottom: 36 }}>
          {!coinIds.length ? (
            <div style={{ textAlign: "center", padding: "64px 0", color: "rgba(180,220,255,.3)", fontSize: 14 }}>
              No holdings yet — buy some coins to get started!
            </div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <TH ch="Coin" /><TH ch="Quantity" right /><TH ch="Avg Buy" right />
                  <TH ch="Current" right /><TH ch="Value" right /><TH ch="P&L" right />
                </tr>
              </thead>
              <tbody>
                {coinIds.map((id, i) => {
                  const h = portfolio[id];
                  const amt = h?.amount ?? 0;
                  const avg = h?.avgBuyPrice ?? 0;
                  const cur = prices[id] ?? avg ?? 0;
                  const val = amt * cur;
                  const rowPnl = avg ? (cur - avg) * amt : 0;
                  const pp = avg ? ((cur - avg) / avg * 100) : 0;
                  const up = rowPnl >= 0;
                  return (
                    <tr key={id} className="oc-tr oc-tr-anim" style={{ animationDelay: `${i * .05}s` }}>
                      <TD>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          {h?.image
                            ? <img src={h.image} alt="" style={{ width: 36, height: 36, borderRadius: "50%", border: "1.5px solid rgba(0,212,255,.2)" }} onError={e => e.target.style.display = "none"} />
                            : <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(0,212,255,.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: "#00d4ff", fontWeight: 700 }}>{h?.symbol?.charAt(0)?.toUpperCase()}</div>}
                          <div>
                            <div style={{ fontWeight: 700, color: "white", fontSize: 13 }}>{h?.name}</div>
                            <div style={{ fontSize: 11, color: "rgba(180,220,255,.4)", textTransform: "uppercase" }}>{h?.symbol}</div>
                          </div>
                        </div>
                      </TD>
                      <TD right mono>{amt.toFixed(6)}</TD>
                      <TD right mono>{symbol}{avg.toFixed(2)}</TD>
                      <TD right mono color="#00d4ff">{symbol}{cur.toLocaleString(undefined, { maximumFractionDigits: 2 })}</TD>
                      <TD right mono>{symbol}{val.toFixed(2)}</TD>
                      <TD right>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 5 }}>
                          {up ? <IcArrowUp size={12} color="#00f5a0" /> : <IcArrowDown size={12} color="#ff4d6d" />}
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 13, color: up ? "#00f5a0" : "#ff4d6d" }}>{up ? "+" : ""}{symbol}{Math.abs(rowPnl).toFixed(2)}</div>
                            <div style={{ fontSize: 11, color: up ? "rgba(0,245,160,.55)" : "rgba(255,77,109,.55)" }}>{up ? "+" : ""}{pp.toFixed(2)}%</div>
                          </div>
                        </div>
                      </TD>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* ── Transactions section header ── */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <IcChart size={15} color="rgba(0,212,255,.5)" />
          <div className="oc-eyebrow" style={{ marginBottom: 0 }}>Transaction History</div>
        </div>

        {/* ── Transactions table ── */}
        <div className="oc-card oc-pop-3" style={{ overflow: "hidden", padding: 0 }}>
          {!(transactions || []).length ? (
            <div style={{ textAlign: "center", padding: "64px 0", color: "rgba(180,220,255,.3)", fontSize: 14 }}>No transactions yet.</div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <TH ch="Coin" /><TH ch="Type" /><TH ch="Price" right />
                  <TH ch="Quantity" right /><TH ch="Total" right /><TH ch="Date" right />
                </tr>
              </thead>
              <tbody>
                {(transactions || []).map((tx, i) => (
                  <tr key={tx.id} className="oc-tr oc-tr-anim" style={{ animationDelay: `${i * .04}s` }}>
                    <TD>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <img src={tx.coinImage} alt="" style={{ width: 30, height: 30, borderRadius: "50%" }} onError={e => e.target.style.display = "none"} />
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 13, color: "white" }}>{tx.coinName}</div>
                          <div style={{ fontSize: 11, color: "rgba(180,220,255,.4)" }}>{tx.coinSymbol?.toUpperCase()}</div>
                        </div>
                      </div>
                    </TD>
                    <TD><span className={tx.type === "BUY" ? "oc-badge-buy" : "oc-badge-sell"}>{tx.type}</span></TD>
                    <TD right mono>{symbol}{tx.price?.toLocaleString(undefined, { maximumFractionDigits: 2 })}</TD>
                    <TD right mono>{tx.quantity?.toFixed(6)}</TD>
                    <TD right mono color="#00d4ff">{symbol}{tx.total?.toFixed(2)}</TD>
                    <TD right small color="rgba(180,220,255,.38)">
                      {new Date(tx.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </TD>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}