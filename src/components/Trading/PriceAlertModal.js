import React, { useState } from "react";
import {
  Dialog, DialogContent, makeStyles, Typography,
  TextField, Button, Select, MenuItem, FormControl, InputLabel,
} from "@material-ui/core";
import { CryptoState } from "../../CryptoContext";

const useStyles = makeStyles(() => ({
  dialog: {
    "& .MuiDialog-paper": {
      background: "linear-gradient(145deg, #0d0d14 0%, #111120 100%)",
      color: "white",
      borderRadius: 20,
      minWidth: 360,
      border: "1px solid rgba(255,255,255,0.06)",
      boxShadow: "0 40px 80px rgba(0,0,0,0.8)",
    },
    "& .MuiBackdrop-root": {
      backdropFilter: "blur(12px)",
      backgroundColor: "rgba(0,0,0,0.7)",
    },
    "& .MuiDialogContent-root": { padding: 0 },
  },
  header: { padding: "22px 22px 0" },
  coinRow: { display: "flex", alignItems: "center", gap: 12, marginBottom: 18 },
  coinImg: { width: 40, height: 40, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.1)" },
  coinName: { fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 17, color: "white" },
  coinMeta: { fontSize: 12, color: "rgba(255,255,255,0.35)", fontFamily: "Montserrat" },
  closeBtn: {
    marginLeft: "auto",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "rgba(255,255,255,0.4)",
    width: 30, height: 30, borderRadius: "50%",
    cursor: "pointer", fontSize: 14,
    display: "flex", alignItems: "center", justifyContent: "center",
    "&:hover": { background: "rgba(255,255,255,0.1)", color: "white" },
  },
  content: { padding: "16px 22px 24px" },
  label: {
    fontSize: 10, color: "rgba(255,255,255,0.3)", textTransform: "uppercase",
    letterSpacing: "1px", marginBottom: 8, fontFamily: "Montserrat",
  },
  input: {
    "& .MuiOutlinedInput-root": {
      color: "white", background: "rgba(255,255,255,0.03)", borderRadius: 12,
      fontFamily: "Montserrat", fontSize: 16, fontWeight: 600,
      "& fieldset": { borderColor: "rgba(255,255,255,0.07)" },
      "&:hover fieldset": { borderColor: "rgba(255,255,255,0.15)" },
      "&.Mui-focused fieldset": { borderColor: "rgba(238,188,29,0.5)" },
      "& input": { padding: "13px 16px" },
    },
    "& .MuiInputLabel-root": { display: "none" },
    marginBottom: 14,
  },
  select: {
    "& .MuiOutlinedInput-root": {
      color: "white", background: "rgba(255,255,255,0.03)", borderRadius: 12,
      "& fieldset": { borderColor: "rgba(255,255,255,0.07)" },
      "&.Mui-focused fieldset": { borderColor: "rgba(238,188,29,0.5)" },
    },
    "& .MuiSelect-root": { color: "white", padding: "13px 16px" },
    "& .MuiSvgIcon-root": { color: "rgba(255,255,255,0.4)" },
    marginBottom: 18,
    width: "100%",
  },
  btn: {
    width: "100%", height: 48, borderRadius: 12,
    background: "linear-gradient(135deg, #EEBC1D, #d4a800)",
    color: "black", fontWeight: 700, fontSize: 14,
    textTransform: "none", fontFamily: "Montserrat",
    boxShadow: "0 8px 20px rgba(238,188,29,0.25)",
    "&:hover": { background: "linear-gradient(135deg, #f5c842, #e0b300)" },
    "&:disabled": { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.2)" },
  },
  alertsList: { marginTop: 20 },
  alertItem: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: 10, padding: "10px 14px", marginBottom: 8,
  },
  alertText: { fontFamily: "Montserrat", fontSize: 13, color: "rgba(255,255,255,0.7)" },
  triggeredBadge: {
    fontSize: 10, background: "rgba(0,210,150,0.15)", color: "#00d296",
    border: "1px solid rgba(0,210,150,0.3)", borderRadius: 6, padding: "2px 8px", fontWeight: 700,
  },
  deleteBtn: {
    background: "none", border: "none", cursor: "pointer",
    color: "rgba(255,77,109,0.6)", fontSize: 16,
    "&:hover": { color: "#ff4d6d" },
  },
  toast: {
    borderRadius: 10, padding: "10px 14px", marginBottom: 14,
    fontSize: 13, fontWeight: 600, fontFamily: "Montserrat",
    display: "flex", alignItems: "center", gap: 8,
  },
  toastSuccess: {
    background: "rgba(238,188,29,0.08)", border: "1px solid rgba(238,188,29,0.2)", color: "#EEBC1D",
  },
}));

export default function PriceAlertModal({ coin, open, onClose }) {
  const classes = useStyles();
  const { addAlert, removeAlert, alerts, symbol } = CryptoState();

  const [targetPrice, setTargetPrice] = useState("");
  const [condition, setCondition] = useState("above");
  const [message, setMessage] = useState(null);

  if (!coin) return null;

  const coinAlerts = alerts.filter((a) => a.coinId === coin.id);

  const handleAdd = () => {
    if (!targetPrice || parseFloat(targetPrice) <= 0) return;
    // Request notification permission
    if (Notification.permission === "default") {
      Notification.requestPermission();
    }
    addAlert(coin, targetPrice, condition);
    setMessage({ text: `Alert set for ${condition} ${symbol}${targetPrice}!` });
    setTargetPrice("");
  };

  const handleClose = () => {
    setMessage(null);
    setTargetPrice("");
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} className={classes.dialog}>
      <div className={classes.header}>
        <div className={classes.coinRow}>
          <img src={coin.image} alt={coin.name} className={classes.coinImg} />
          <div>
            <div className={classes.coinName}>Price Alert</div>
            <div className={classes.coinMeta}>
              {coin.name} · {symbol}{coin.current_price?.toLocaleString()}
            </div>
          </div>
          <button className={classes.closeBtn} onClick={handleClose}>✕</button>
        </div>
      </div>

      <DialogContent>
        <div className={classes.content}>
          {message && (
            <div className={`${classes.toast} ${classes.toastSuccess}`}>
              🔔 {message.text}
            </div>
          )}

          <div className={classes.label}>Condition</div>
          <Select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            variant="outlined"
            className={classes.select}
          >
            <MenuItem value="above">📈 Price goes Above</MenuItem>
            <MenuItem value="below">📉 Price goes Below</MenuItem>
          </Select>

          <div className={classes.label}>Target Price ({symbol})</div>
          <TextField
            fullWidth variant="outlined" type="number"
            placeholder={`e.g. ${coin.current_price?.toFixed(2)}`}
            value={targetPrice}
            onChange={(e) => { setTargetPrice(e.target.value); setMessage(null); }}
            className={classes.input}
          />

          <Button className={classes.btn} onClick={handleAdd}
            disabled={!targetPrice || parseFloat(targetPrice) <= 0}>
            🔔 Set Alert
          </Button>

          {/* Existing alerts */}
          {coinAlerts.length > 0 && (
            <div className={classes.alertsList}>
              <Typography style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, fontFamily: "Montserrat", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>
                Active Alerts
              </Typography>
              {coinAlerts.map((alert) => (
                <div key={alert.id} className={classes.alertItem}>
                  <div>
                    <span className={classes.alertText}>
                      {alert.condition === "above" ? "📈" : "📉"} {alert.condition} {symbol}{alert.targetPrice?.toLocaleString()}
                    </span>
                    {alert.triggered && (
                      <span className={classes.triggeredBadge} style={{ marginLeft: 8 }}>✓ Triggered</span>
                    )}
                  </div>
                  <button className={classes.deleteBtn} onClick={() => removeAlert(alert.id)}>✕</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}