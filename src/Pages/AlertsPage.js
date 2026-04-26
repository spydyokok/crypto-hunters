import React from "react";
import OceanBackground from "../components/OceanBackground";
import { NeonBell, IcBell, IcCheck, IcClock, NeonBox } from "../components/NeonIcons";
import { CryptoState } from "../CryptoContext";

export default function AlertsPage() {
  const { alerts, removeAlert, symbol } = CryptoState();
  const list      = alerts || [];
  const active    = list.filter(a => !a.triggered).length;
  const triggered = list.filter(a =>  a.triggered).length;

  return (
    <div className="ocean-page">
      <OceanBackground />
      <div className="ocean-content" style={{ maxWidth: 760, margin: "0 auto", padding: "52px 24px 80px" }}>

        {/* ── Page header ── */}
        <div className="oc-pop-1" style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 40 }}>
          <NeonBell sz={56} ic={26} />
          <div>
            <div className="oc-eyebrow">Notifications</div>
            <div className="oc-title">Price Alerts</div>
            <div className="oc-subtitle">Get notified the moment your price targets are hit — live from CoinGecko.</div>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 40 }}>
          {[
            { label: "Total",     value: list.length,  color: "#00d4ff", Icon: IcBell,  cls: "oc-pop-1" },
            { label: "Active",    value: active,        color: "#ffd60a", Icon: IcClock, cls: "oc-pop-2" },
            { label: "Triggered", value: triggered,     color: "#00f5a0", Icon: IcCheck, cls: "oc-pop-3" },
          ].map(s => (
            <div key={s.label} className={`oc-card ${s.cls}`} style={{ padding: "22px 20px" }}>
              <s.Icon size={20} color={s.color} />
              <div className="oc-mono" style={{ fontSize: 28, fontWeight: 700, color: s.color, marginTop: 10, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 10, fontWeight: 600, color: "rgba(180,220,255,.4)", textTransform: "uppercase", letterSpacing: "1.2px", marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* ── Empty state ── */}
        {list.length === 0 ? (
          <div className="oc-card oc-pop-2" style={{ padding: "72px 0", textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
              <NeonBell sz={64} ic={30} />
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "rgba(180,220,255,.5)" }}>No alerts yet</div>
            <div style={{ fontSize: 13, color: "rgba(180,220,255,.28)", marginTop: 8 }}>
              Open any coin page and click "Set Price Alert" to get started
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {list.map((alert, i) => (
              <div key={alert.id} className="oc-card oc-tr-anim"
                style={{ padding: "18px 22px", display: "flex", alignItems: "center", gap: 16, animationDelay: `${i * 0.06}s` }}>

                {/* Coin image */}
                <img src={alert.coinImage} alt={alert.coinName}
                  style={{ width: 44, height: 44, borderRadius: "50%", border: "1.5px solid rgba(0,212,255,.2)", flexShrink: 0 }}
                  onError={e => e.target.style.display = "none"} />

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "white", marginBottom: 3 }}>{alert.coinName}</div>
                  <div style={{ fontSize: 13, color: "rgba(180,220,255,.45)" }}>
                    Price {alert.condition === "above" ? "rises above" : "drops below"}{" "}
                    <span className="oc-mono" style={{ color: "#00d4ff", fontSize: 12 }}>
                      {symbol}{alert.targetPrice?.toLocaleString()}
                    </span>
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(180,220,255,.28)", marginTop: 2 }}>
                    Set {new Date(alert.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </div>
                </div>

                {/* Status badge */}
                <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
                  {alert.triggered
                    ? <IcCheck size={15} color="#00f5a0" />
                    : <IcClock size={15} color="#ffd60a" />}
                  <span style={{
                    fontSize: 11, fontWeight: 700, borderRadius: 7, padding: "4px 10px",
                    background: alert.triggered ? "rgba(0,245,160,.12)" : "rgba(255,214,10,.1)",
                    color: alert.triggered ? "#00f5a0" : "#ffd60a",
                    border: `1px solid ${alert.triggered ? "rgba(0,245,160,.3)" : "rgba(255,214,10,.25)"}`,
                  }}>
                    {alert.triggered ? "Triggered" : "Active"}
                  </span>
                </div>

                {/* Remove button */}
                <button onClick={() => removeAlert(alert.id)} style={{
                  flexShrink: 0, background: "rgba(255,77,109,.07)",
                  border: "1px solid rgba(255,77,109,.22)", color: "#ff4d6d",
                  borderRadius: 8, padding: "7px 14px", cursor: "pointer",
                  fontWeight: 600, fontSize: 12, transition: "all .2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(255,77,109,.18)"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(255,77,109,.07)"}
                >Remove</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}