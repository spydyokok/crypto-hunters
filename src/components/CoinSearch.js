import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const SF = "-apple-system,'SF Pro Display','SF Pro Text','Helvetica Neue',BlinkMacSystemFont,system-ui,sans-serif";

/**
 * CoinSearch — a search input with a portal-based dropdown.
 *
 * The dropdown is rendered directly on document.body via createPortal,
 * so no parent overflow / transform / backdrop-filter can clip it.
 * Position is tracked every animation frame while open so it stays
 * anchored even when the page scrolls.
 *
 * Props:
 *   label      – string label above the input (optional)
 *   color      – accent colour (hex), default "#00d4ff"
 *   coins      – array of CoinGecko coin objects
 *   selectedId – currently selected coin id
 *   onSelect   – callback(coinId)
 *   placeholder– input placeholder text
 */
export default function CoinSearch({
  label,
  color = "#00d4ff",
  coins = [],
  selectedId,
  onSelect,
  placeholder = "Search coin…",
}) {
  const [query, setQuery] = useState("");
  const [open,  setOpen]  = useState(false);
  const [pos,   setPos]   = useState({ top: 0, left: 0, width: 0 });

  const wrapRef   = useRef(null);
  const anchorRef = useRef(null);
  const rafRef    = useRef(null);

  const selected = coins.find(c => c.id === selectedId);

  /* ── Track anchor position every frame while dropdown is open ── */
  useEffect(() => {
    if (!open) { cancelAnimationFrame(rafRef.current); return; }
    const track = () => {
      if (anchorRef.current) {
        const r = anchorRef.current.getBoundingClientRect();
        setPos({ top: r.bottom + 6, left: r.left, width: r.width });
      }
      rafRef.current = requestAnimationFrame(track);
    };
    rafRef.current = requestAnimationFrame(track);
    return () => cancelAnimationFrame(rafRef.current);
  }, [open]);

  /* ── Close on outside click ── */
  useEffect(() => {
    const h = (e) => {
      if (
        wrapRef.current && !wrapRef.current.contains(e.target) &&
        !e.target.closest("[data-coinsearch-drop]")
      ) setOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const filtered = coins
    .filter(c =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.symbol.toLowerCase().includes(query.toLowerCase())
    )
    .slice(0, 8);

  const pick = (coin) => { onSelect(coin.id); setQuery(""); setOpen(false); };

  return (
    <div ref={wrapRef} style={{ position: "relative", width: "100%" }}>
      {/* Optional label */}
      {label && (
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: "1.5px",
          textTransform: "uppercase", marginBottom: 8, fontFamily: SF,
          color: `${color}99`,
        }}>{label}</div>
      )}

      {/* Input box (this is the anchor we measure) */}
      <div ref={anchorRef} style={{
        display: "flex", alignItems: "center", gap: 10,
        background: `${color}0d`,
        border: `1px solid ${open ? color : `${color}44`}`,
        borderRadius: 12, padding: "11px 14px",
        transition: "border-color .2s, box-shadow .2s",
        boxShadow: open ? `0 0 0 3px ${color}22` : "none",
        cursor: "text",
      }} onClick={() => anchorRef.current?.querySelector("input")?.focus()}>
        {/* Selected coin pill */}
        {selected && !query && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
            <img
              src={selected.image} alt=""
              style={{ width: 24, height: 24, borderRadius: "50%" }}
              onError={e => e.target.style.display = "none"}
            />
            <span style={{ fontFamily: SF, fontWeight: 700, fontSize: 13, color: "white" }}>
              {selected.symbol.toUpperCase()}
            </span>
          </div>
        )}

        <input
          type="text"
          placeholder={selected && !query ? selected.name : placeholder}
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          style={{
            flex: 1, background: "transparent", border: "none", outline: "none",
            color: "#e0f4ff", fontFamily: SF, fontSize: 13, fontWeight: 500, minWidth: 0,
          }}
        />

        {/* Clear / chevron */}
        {query ? (
          <button
            onMouseDown={e => { e.preventDefault(); setQuery(""); setOpen(false); }}
            style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(180,220,255,.45)", fontSize: 15, lineHeight: 1, padding: 0, flexShrink: 0 }}
          >✕</button>
        ) : (
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, opacity: 0.3 }}>
            <path
              d={open ? "M6 15L12 9L18 15" : "M6 9L12 15L18 9"}
              stroke="#e0f4ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      {/* Portal dropdown — appended to document.body, always on top */}
      {open && filtered.length > 0 && createPortal(
        <div
          data-coinsearch-drop="true"
          style={{
            position: "fixed",
            top:   pos.top,
            left:  pos.left,
            width: pos.width,
            zIndex: 999999,
            background: "rgba(4,14,28,.98)",
            backdropFilter: "blur(28px)",
            WebkitBackdropFilter: "blur(28px)",
            border: `1px solid ${color}44`,
            borderRadius: 14,
            boxShadow: `0 24px 64px rgba(0,0,0,.9), 0 0 0 1px ${color}18`,
            overflow: "hidden",
          }}
        >
          {filtered.map((coin, i) => (
            <div
              key={coin.id}
              onMouseDown={() => pick(coin)}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "11px 16px", cursor: "pointer",
                borderBottom: i < filtered.length - 1 ? "1px solid rgba(255,255,255,.05)" : "none",
                background: coin.id === selectedId ? `${color}18` : "transparent",
                transition: "background .1s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = `${color}22`}
              onMouseLeave={e => e.currentTarget.style.background = coin.id === selectedId ? `${color}18` : "transparent"}
            >
              <img
                src={coin.image} alt=""
                style={{ width: 30, height: 30, borderRadius: "50%", flexShrink: 0 }}
                onError={e => e.target.style.display = "none"}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: SF, fontWeight: 700, fontSize: 13, color: "white", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{coin.name}</div>
                <div style={{ fontFamily: SF, fontSize: 11, color: "rgba(180,220,255,.4)" }}>{coin.symbol.toUpperCase()}</div>
              </div>
              <div style={{
                fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 700, flexShrink: 0,
                color: (coin.price_change_percentage_24h || 0) >= 0 ? "#00f5a0" : "#ff4d6d",
              }}>
                {(coin.price_change_percentage_24h || 0) >= 0 ? "+" : ""}
                {(coin.price_change_percentage_24h || 0).toFixed(2)}%
              </div>
            </div>
          ))}
        </div>,
        document.body
      )}
    </div>
  );
}