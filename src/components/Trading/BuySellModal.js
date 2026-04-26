import React, { useState, useEffect } from "react";
import {
  Button,
  Dialog,
  DialogContent,
  makeStyles,
  TextField,
  Tabs,
  Tab,
  Typography,
} from "@material-ui/core";
import { CryptoState } from "../../CryptoContext";

const loadFonts = () => {
  if (!document.getElementById("buysell-fonts")) {
    const link = document.createElement("link");
    link.id = "buysell-fonts";
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=DM+Mono:wght@400;500&display=swap";
    document.head.appendChild(link);
  }
};

const useStyles = makeStyles(() => ({
  dialog: {
    "& .MuiDialog-paper": {
      background: "linear-gradient(145deg, #0d0d14 0%, #111120 100%)",
      color: "white",
      borderRadius: 24,
      width: 420,
      maxWidth: "95vw",
      border: "1px solid rgba(255,255,255,0.06)",
      boxShadow: "0 40px 80px rgba(0,0,0,0.8)",
      overflowX: "hidden",
      overflowY: "auto",
      position: "relative",
    },
    "& .MuiBackdrop-root": {
      backdropFilter: "blur(12px)",
      backgroundColor: "rgba(0,0,0,0.7)",
    },
    "& .MuiDialogContent-root": {
      padding: 0,
      overflowY: "visible",
    },
  },

  glow: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 220,
    height: 220,
    borderRadius: "50%",
    pointerEvents: "none",
    zIndex: 0,
    transition: "background 0.3s",
  },

  // ── Header ──────────────────────────────────────────────────────
  header: {
    padding: "22px 22px 0 22px",
    position: "relative",
    zIndex: 1,
  },
  coinRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 18,
  },
  coinImg: {
    width: 44,
    height: 44,
    borderRadius: "50%",
    objectFit: "cover",
    flexShrink: 0,
    border: "2px solid rgba(255,255,255,0.1)",
  },
  coinName: {
    fontFamily: "'Sora', sans-serif",
    fontWeight: 700,
    fontSize: 17,
    color: "#ffffff",
    lineHeight: 1.2,
  },
  coinMeta: {
    fontSize: 12,
    color: "rgba(255,255,255,0.35)",
    marginTop: 3,
    fontFamily: "'DM Mono', monospace",
    letterSpacing: "0.4px",
  },
  closeBtn: {
    marginLeft: "auto",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "rgba(255,255,255,0.4)",
    width: 30,
    height: 30,
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    transition: "all 0.2s",
    "&:hover": {
      background: "rgba(255,255,255,0.1)",
      color: "white",
    },
  },

  // ── Tabs ─────────────────────────────────────────────────────────
  tabsWrap: {
    padding: "0 22px 4px",
    position: "relative",
    zIndex: 1,
  },
  tabs: {
    background: "rgba(255,255,255,0.04)",
    borderRadius: 12,
    padding: 4,
    minHeight: "unset",
    "& .MuiTabs-flexContainer": { gap: 4 },
    "& .MuiTabs-indicator": { display: "none" },
  },
  tabBuy: {
    minHeight: 36,
    borderRadius: 9,
    fontFamily: "'Sora', sans-serif",
    fontWeight: 600,
    fontSize: 13,
    textTransform: "none",
    color: "rgba(255,255,255,0.35)",
    transition: "all 0.2s",
    "&.Mui-selected": {
      background: "linear-gradient(135deg, #00d296, #00b37d)",
      color: "white",
      boxShadow: "0 4px 14px rgba(0,210,150,0.3)",
    },
  },
  tabSell: {
    minHeight: 36,
    borderRadius: 9,
    fontFamily: "'Sora', sans-serif",
    fontWeight: 600,
    fontSize: 13,
    textTransform: "none",
    color: "rgba(255,255,255,0.35)",
    transition: "all 0.2s",
    "&.Mui-selected": {
      background: "linear-gradient(135deg, #ff4d6d, #c9184a)",
      color: "white",
      boxShadow: "0 4px 14px rgba(255,77,109,0.3)",
    },
  },

  // ── Content ───────────────────────────────────────────────────────
  content: {
    padding: "18px 22px 24px",
    position: "relative",
    zIndex: 1,
  },

  // ── Balance Card ──────────────────────────────────────────────────
  balanceCard: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: 14,
    padding: "12px 16px",
    marginBottom: 18,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  balanceItem: { display: "flex", flexDirection: "column", gap: 4 },
  balanceLabel: {
    fontSize: 10,
    color: "rgba(255,255,255,0.3)",
    textTransform: "uppercase",
    letterSpacing: "1px",
    fontFamily: "'DM Mono', monospace",
  },
  balanceValue: {
    fontSize: 14,
    fontWeight: 700,
    color: "white",
    fontFamily: "'DM Mono', monospace",
  },
  balanceDivider: {
    width: 1,
    height: 32,
    background: "rgba(255,255,255,0.06)",
  },

  // ── Toast ─────────────────────────────────────────────────────────
  toast: {
    borderRadius: 10,
    padding: "10px 14px",
    marginBottom: 16,
    fontSize: 13,
    fontWeight: 600,
    fontFamily: "'Sora', sans-serif",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  toastSuccess: {
    background: "rgba(0,210,150,0.07)",
    border: "1px solid rgba(0,210,150,0.2)",
    color: "#00d296",
  },
  toastError: {
    background: "rgba(255,77,109,0.07)",
    border: "1px solid rgba(255,77,109,0.2)",
    color: "#ff4d6d",
  },

  // ── Input ─────────────────────────────────────────────────────────
  inputLabel: {
    fontSize: 10,
    color: "rgba(255,255,255,0.3)",
    textTransform: "uppercase",
    letterSpacing: "1px",
    marginBottom: 8,
    fontFamily: "'DM Mono', monospace",
  },
  inputWrap: { position: "relative", marginBottom: 12 },
  inputBuy: {
    "& .MuiOutlinedInput-root": {
      color: "white",
      background: "rgba(255,255,255,0.03)",
      borderRadius: 12,
      fontFamily: "'DM Mono', monospace",
      fontSize: 20,
      fontWeight: 700,
      "& fieldset": { borderColor: "rgba(255,255,255,0.07)" },
      "&:hover fieldset": { borderColor: "rgba(255,255,255,0.14)" },
      "&.Mui-focused fieldset": { borderColor: "rgba(0,210,150,0.5)", borderWidth: 1.5 },
      "& input": { padding: "14px 64px 14px 16px" },
    },
    "& .MuiInputLabel-root": { display: "none" },
  },
  inputSell: {
    "& .MuiOutlinedInput-root": {
      color: "white",
      background: "rgba(255,255,255,0.03)",
      borderRadius: 12,
      fontFamily: "'DM Mono', monospace",
      fontSize: 20,
      fontWeight: 700,
      "& fieldset": { borderColor: "rgba(255,255,255,0.07)" },
      "&:hover fieldset": { borderColor: "rgba(255,255,255,0.14)" },
      "&.Mui-focused fieldset": { borderColor: "rgba(255,77,109,0.5)", borderWidth: 1.5 },
      "& input": { padding: "14px 64px 14px 16px" },
    },
    "& .MuiInputLabel-root": { display: "none" },
  },
  inputSuffix: {
    position: "absolute",
    right: 14,
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: 11,
    fontWeight: 700,
    color: "rgba(255,255,255,0.25)",
    fontFamily: "'DM Mono', monospace",
    pointerEvents: "none",
  },

  // ── Quick Buttons ─────────────────────────────────────────────────
  quickRow: { display: "flex", gap: 7, marginBottom: 18 },
  quickBtnBuy: {
    flex: 1,
    height: 30,
    borderRadius: 8,
    border: "1px solid rgba(0,210,150,0.2)",
    background: "rgba(0,210,150,0.04)",
    color: "rgba(0,210,150,0.8)",
    fontSize: 11,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "'DM Mono', monospace",
    transition: "all 0.18s",
    "&:hover": {
      background: "rgba(0,210,150,0.12)",
      color: "#00d296",
    },
  },
  quickBtnSell: {
    flex: 1,
    height: 30,
    borderRadius: 8,
    border: "1px solid rgba(255,77,109,0.2)",
    background: "rgba(255,77,109,0.04)",
    color: "rgba(255,77,109,0.8)",
    fontSize: 11,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "'DM Mono', monospace",
    transition: "all 0.18s",
    "&:hover": {
      background: "rgba(255,77,109,0.12)",
      color: "#ff4d6d",
    },
  },

  // ── Summary ───────────────────────────────────────────────────────
  summaryBox: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.05)",
    borderRadius: 12,
    padding: "12px 14px",
    marginBottom: 16,
    display: "flex",
    flexDirection: "column",
    gap: 9,
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: 11,
    color: "rgba(255,255,255,0.3)",
    fontFamily: "'DM Mono', monospace",
  },
  summaryValue: {
    fontSize: 12,
    fontWeight: 600,
    color: "rgba(255,255,255,0.75)",
    fontFamily: "'DM Mono', monospace",
  },
  summaryDivider: { height: 1, background: "rgba(255,255,255,0.04)" },

  // ── Action Buttons ────────────────────────────────────────────────
  btnBuy: {
    width: "100%",
    height: 50,
    borderRadius: 13,
    background: "linear-gradient(135deg, #00d296 0%, #00a87a 100%)",
    color: "white",
    fontFamily: "'Sora', sans-serif",
    fontWeight: 700,
    fontSize: 15,
    textTransform: "none",
    boxShadow: "0 8px 20px rgba(0,210,150,0.25)",
    transition: "all 0.22s",
    "&:hover": {
      background: "linear-gradient(135deg, #00e8a8, #00c48e)",
      boxShadow: "0 12px 28px rgba(0,210,150,0.38)",
      transform: "translateY(-1px)",
    },
    "&:disabled": {
      background: "rgba(255,255,255,0.05)",
      color: "rgba(255,255,255,0.18)",
      boxShadow: "none",
    },
  },
  btnSell: {
    width: "100%",
    height: 50,
    borderRadius: 13,
    background: "linear-gradient(135deg, #ff4d6d 0%, #c9184a 100%)",
    color: "white",
    fontFamily: "'Sora', sans-serif",
    fontWeight: 700,
    fontSize: 15,
    textTransform: "none",
    boxShadow: "0 8px 20px rgba(255,77,109,0.25)",
    transition: "all 0.22s",
    "&:hover": {
      background: "linear-gradient(135deg, #ff6b84, #e0204d)",
      boxShadow: "0 12px 28px rgba(255,77,109,0.38)",
      transform: "translateY(-1px)",
    },
    "&:disabled": {
      background: "rgba(255,255,255,0.05)",
      color: "rgba(255,255,255,0.18)",
      boxShadow: "none",
    },
  },

  // ── Empty State ───────────────────────────────────────────────────
  emptyState: {
    textAlign: "center",
    padding: "28px 0 12px",
  },
  emptyText: {
    color: "rgba(255,255,255,0.28)",
    fontFamily: "'Sora', sans-serif",
    fontSize: 13,
    lineHeight: 1.6,
  },
}));

export default function BuySellModal({ coin, open, onClose, defaultTab = 0 }) {
  const classes = useStyles();
  const { buyCoin, sellCoin, wallet, portfolio, symbol } = CryptoState();

  const [tab, setTab] = useState(0);
  const [usdAmount, setUsdAmount] = useState("");
  const [coinQty, setCoinQty] = useState("");
  const [message, setMessage] = useState(null);

  useEffect(() => { loadFonts(); }, []);
  useEffect(() => { if (open) setTab(defaultTab ?? 0); }, [open, defaultTab]);

  if (!coin) return null;

  const isBuy = tab === 0;
  const holding = portfolio?.[coin.id] ?? null;
  const currentPrice = coin.current_price ?? 0;
  const avgBuyPrice = holding?.avgBuyPrice ?? 0;
  const holdingAmount = holding?.amount ?? 0;
  const coinsBuyable = usdAmount && currentPrice ? parseFloat(usdAmount) / currentPrice : 0;
  const sellValue = coinQty && currentPrice ? parseFloat(coinQty) * currentPrice : 0;
  const pnl = holding && coinQty && avgBuyPrice
    ? (currentPrice - avgBuyPrice) * parseFloat(coinQty)
    : 0;

  const handleBuy = () => {
    const result = buyCoin(coin, parseFloat(usdAmount));
    setMessage(result);
    if (result.success) setUsdAmount("");
  };

  const handleSell = () => {
    const result = sellCoin(coin, parseFloat(coinQty));
    setMessage(result);
    if (result.success) setCoinQty("");
  };

  const handleClose = () => {
    setMessage(null);
    setUsdAmount("");
    setCoinQty("");
    onClose();
  };

  const handleTabChange = (_, v) => {
    setTab(v);
    setMessage(null);
    setUsdAmount("");
    setCoinQty("");
  };

  return (
    <Dialog open={open} onClose={handleClose} className={classes.dialog}>

      {/* Ambient glow */}
      <div
        className={classes.glow}
        style={{
          background: isBuy
            ? "radial-gradient(circle, rgba(0,210,150,0.08) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(255,77,109,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Header */}
      <div className={classes.header}>
        <div className={classes.coinRow}>
          <img
            src={coin.image}
            alt={coin.name}
            className={classes.coinImg}
            onError={(e) => { e.target.style.display = "none"; }}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className={classes.coinName}>{coin.name}</div>
            <div className={classes.coinMeta}>
              {symbol}{currentPrice?.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              &nbsp;·&nbsp;{coin.symbol?.toUpperCase()}
            </div>
          </div>
          <button className={classes.closeBtn} onClick={handleClose}>✕</button>
        </div>
      </div>

      {/* Tabs */}
      <div className={classes.tabsWrap}>
        <Tabs value={tab} onChange={handleTabChange} className={classes.tabs} variant="fullWidth">
          <Tab label="↑  Buy" className={classes.tabBuy} disableRipple />
          <Tab label="↓  Sell" className={classes.tabSell} disableRipple />
        </Tabs>
      </div>

      <DialogContent>
        <div className={classes.content}>

          {/* Balance Card */}
          <div className={classes.balanceCard}>
            <div className={classes.balanceItem}>
              <span className={classes.balanceLabel}>Cash Balance</span>
              <span className={classes.balanceValue}>
                {symbol}{wallet?.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </span>
            </div>
            <div className={classes.balanceDivider} />
            <div className={classes.balanceItem} style={{ alignItems: "flex-end" }}>
              <span className={classes.balanceLabel}>Holdings</span>
              <span className={classes.balanceValue}>
                {holding ? `${holdingAmount.toFixed(4)} ${coin.symbol?.toUpperCase()}` : "—"}
              </span>
            </div>
          </div>

          {/* Toast */}
          {message && (
            <div className={`${classes.toast} ${message.success ? classes.toastSuccess : classes.toastError}`}>
              <span>{message.success ? "✓" : "✕"}</span>
              {message.message}
            </div>
          )}

          {/* ── BUY ── */}
          {isBuy && (
            <>
              <div className={classes.inputLabel}>Amount to spend</div>
              <div className={classes.inputWrap}>
                <TextField
                  fullWidth variant="outlined" type="number" placeholder="0.00"
                  value={usdAmount}
                  onChange={(e) => { setUsdAmount(e.target.value); setMessage(null); }}
                  className={classes.inputBuy}
                />
                <span className={classes.inputSuffix}>{symbol}</span>
              </div>

              <div className={classes.quickRow}>
                {[25, 50, 75, 100].map((pct) => (
                  <button key={pct} className={classes.quickBtnBuy}
                    onClick={() => setUsdAmount(((wallet * pct) / 100).toFixed(2))}>
                    {pct}%
                  </button>
                ))}
              </div>

              {usdAmount && parseFloat(usdAmount) > 0 && (
                <div className={classes.summaryBox}>
                  <div className={classes.summaryRow}>
                    <span className={classes.summaryLabel}>You receive</span>
                    <span className={classes.summaryValue}>
                      {coinsBuyable.toFixed(6)} {coin.symbol?.toUpperCase()}
                    </span>
                  </div>
                  <div className={classes.summaryDivider} />
                  <div className={classes.summaryRow}>
                    <span className={classes.summaryLabel}>Price per coin</span>
                    <span className={classes.summaryValue}>
                      {symbol}{currentPrice?.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              )}

              <Button className={classes.btnBuy} onClick={handleBuy}
                disabled={!usdAmount || parseFloat(usdAmount) <= 0 || parseFloat(usdAmount) > wallet}>
                Buy {coin.symbol?.toUpperCase()}
              </Button>
            </>
          )}

          {/* ── SELL ── */}
          {!isBuy && (
            <>
              {!holding ? (
                <div className={classes.emptyState}>
                  <Typography style={{ fontSize: 36, marginBottom: 12 }}>📭</Typography>
                  <Typography className={classes.emptyText}>
                    You don't own any {coin.name} yet.<br />Switch to Buy to get started.
                  </Typography>
                </div>
              ) : (
                <>
                  <div className={classes.inputLabel}>Quantity to sell</div>
                  <div className={classes.inputWrap}>
                    <TextField
                      fullWidth variant="outlined" type="number" placeholder="0.000000"
                      value={coinQty}
                      onChange={(e) => { setCoinQty(e.target.value); setMessage(null); }}
                      className={classes.inputSell}
                    />
                    <span className={classes.inputSuffix}>{coin.symbol?.toUpperCase()}</span>
                  </div>

                  <div className={classes.quickRow}>
                    {[25, 50, 75, 100].map((pct) => (
                      <button key={pct} className={classes.quickBtnSell}
                        onClick={() => setCoinQty(((holdingAmount * pct) / 100).toFixed(6))}>
                        {pct}%
                      </button>
                    ))}
                  </div>

                  {coinQty && parseFloat(coinQty) > 0 && (
                    <div className={classes.summaryBox}>
                      <div className={classes.summaryRow}>
                        <span className={classes.summaryLabel}>You receive</span>
                        <span className={classes.summaryValue}>{symbol}{sellValue.toFixed(2)}</span>
                      </div>
                      <div className={classes.summaryDivider} />
                      <div className={classes.summaryRow}>
                        <span className={classes.summaryLabel}>Avg buy price</span>
                        <span className={classes.summaryValue}>{symbol}{avgBuyPrice.toFixed(2)}</span>
                      </div>
                      <div className={classes.summaryDivider} />
                      <div className={classes.summaryRow}>
                        <span className={classes.summaryLabel}>Profit / Loss</span>
                        <span className={classes.summaryValue}
                          style={{ color: pnl >= 0 ? "#00d296" : "#ff4d6d" }}>
                          {pnl >= 0 ? "+" : ""}{symbol}{Math.abs(pnl).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  )}

                  <Button className={classes.btnSell} onClick={handleSell}
                    disabled={!coinQty || parseFloat(coinQty) <= 0 || parseFloat(coinQty) > holdingAmount}>
                    Sell {coin.symbol?.toUpperCase()}
                  </Button>
                </>
              )}
            </>
          )}

        </div>
      </DialogContent>
    </Dialog>
  );
}