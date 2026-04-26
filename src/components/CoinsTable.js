import React, { useEffect, useState } from "react";
import Pagination from "@material-ui/lab/Pagination";
import { makeStyles } from "@material-ui/core/styles";
import { createTheme, ThemeProvider, LinearProgress, Tooltip } from "@material-ui/core";
import axios from "axios";
import { CoinList } from "../config/api";
import { useHistory } from "react-router-dom";
import { CryptoState } from "../CryptoContext";

export function numberWithCommas(x) {
  if (!x) return "0";
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const injectCSS = () => {
  if (document.getElementById("coins-table-css")) return;
  const s = document.createElement("style");
  s.id = "coins-table-css";
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Space+Mono&display=swap');

    @keyframes ct-fade-in { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
    @keyframes ct-border   { 0%,100%{border-color:rgba(0,212,255,0.1)} 50%{border-color:rgba(0,212,255,0.3)} }
    @keyframes ct-shimmer  { 0%{background-position:-400px 0} 100%{background-position:400px 0} }

    .ct-section { animation:ct-fade-in 0.6s ease-out both; }

    .ct-filter-btn {
      padding:7px 18px; border-radius:20px; cursor:pointer;
      font-family:'Poppins',sans-serif; font-weight:600; font-size:12px;
      transition:all 0.2s; border:1px solid rgba(0,212,255,0.18);
      background:rgba(0,212,255,0.04); color:rgba(180,220,255,0.55);
      letter-spacing:0.3px;
    }
    .ct-filter-btn:hover {
      background:rgba(0,212,255,0.1); color:#00d4ff;
      border-color:rgba(0,212,255,0.4);
      box-shadow:0 0 12px rgba(0,212,255,0.15);
    }
    .ct-filter-btn.active {
      background:rgba(0,212,255,0.14); color:#00d4ff;
      border-color:#00d4ff;
      box-shadow:0 0 16px rgba(0,212,255,0.2);
    }

    .ct-row {
      transition:all 0.2s; cursor:pointer;
      border-bottom:1px solid rgba(0,212,255,0.06) !important;
    }
    .ct-row:hover {
      background:rgba(0,212,255,0.05) !important;
      border-color:rgba(0,212,255,0.2) !important;
    }
    .ct-row td {
      color:#e0f4ff !important;
      font-family:'Poppins',sans-serif !important;
      border-bottom:none !important;
    }
    .ct-head th {
      font-family:'Poppins',sans-serif !important;
      font-weight:700 !important; font-size:11px !important;
      letter-spacing:1px !important; text-transform:uppercase !important;
      color:rgba(0,212,255,0.6) !important;
      background:#071428 !important;
      border-bottom:1px solid rgba(0,212,255,0.15) !important;
      padding:16px 14px !important;
    }
    .ct-star-btn {
      background:none; border:none; cursor:pointer;
      font-size:16px; padding:2px 4px; transition:transform 0.2s;
    }
    .ct-star-btn:hover { transform:scale(1.3); }

    .ct-gainer-row { background: rgba(0,245,160,0.025) !important; }
    .ct-loser-row  { background: rgba(255,77,109,0.025) !important; }

    .ct-search input {
      font-family:'Poppins',sans-serif !important;
      color:#e0f4ff !important;
    }
    .ct-search label { font-family:'Poppins',sans-serif !important; color:rgba(0,212,255,0.5) !important; }
    .ct-search .MuiOutlinedInput-root fieldset { border-color:rgba(0,212,255,0.2) !important; border-radius:12px !important; }
    .ct-search .MuiOutlinedInput-root:hover fieldset { border-color:rgba(0,212,255,0.45) !important; }
    .ct-search .MuiOutlinedInput-root.Mui-focused fieldset { border-color:#00d4ff !important; box-shadow:0 0 0 2px rgba(0,212,255,0.1); }

    .ct-pagination .MuiPaginationItem-root { color:rgba(0,212,255,0.6)!important; font-family:'Poppins',sans-serif!important; }
    .ct-pagination .MuiPaginationItem-root.Mui-selected { background:rgba(0,212,255,0.15)!important; color:#00d4ff!important; border:1px solid rgba(0,212,255,0.35)!important; }

    .gl-card { background:#0a1f3d; border:1px solid rgba(0,212,255,0.1); border-radius:12px;
      padding:10px 14px; display:flex; align-items:center; gap:10px; cursor:pointer;
      transition:all 0.2s; }
    .gl-card:hover { background:#0f2a50; border-color:rgba(0,212,255,0.35); transform:translateY(-1px); box-shadow:0 6px 20px rgba(0,100,200,0.2); }
  `;
  document.head.appendChild(s);
};

const useStyles = makeStyles({
  root: {
    background:"linear-gradient(180deg,#071428 0%,#020917 100%)",
    minHeight:"50vh",
    padding:"40px 0",
  },
  wrap: { maxWidth:1100, margin:"0 auto", padding:"0 24px" },
  sectionLabel: {
    fontFamily:"'Poppins',sans-serif",
    fontWeight:700, fontSize:10,
    color:"rgba(0,212,255,0.45)",
    textTransform:"uppercase", letterSpacing:"3px",
    marginBottom:6,
  },
  sectionTitle: {
    fontFamily:"'Poppins',sans-serif",
    fontWeight:700, fontSize:22, color:"white",
    marginBottom:28,
  },
  glRow: { display:"flex", gap:20, marginBottom:40, flexWrap:"wrap" },
  glColumn: { flex:"1 1 260px" },
  glTitle: {
    fontFamily:"'Poppins',sans-serif",
    fontWeight:700, fontSize:13, color:"white", marginBottom:12,
  },
  filterRow: { display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" },
  tableWrap: {
    background:"rgba(7,20,40,0.8)",
    backdropFilter:"blur(14px)",
    border:"1px solid rgba(0,212,255,0.12)",
    borderRadius:20,
    overflow:"hidden",
    animation:"ct-border 5s ease-in-out infinite",
  },
  searchWrap: { marginBottom:20 },
  input: {
    width:"100%",
    background:"rgba(0,212,255,0.04)",
    border:"1px solid rgba(0,212,255,0.18)",
    borderRadius:12,
    padding:"12px 18px",
    color:"#e0f4ff",
    fontFamily:"'Poppins',sans-serif",
    fontSize:13,
    outline:"none",
    transition:"border-color 0.2s",
  },
  rankBadge: {
    width:28, height:28, borderRadius:"50%",
    display:"flex", alignItems:"center", justifyContent:"center",
    fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:11,
  },
  paginationWrap: {
    display:"flex", justifyContent:"center", padding:"24px 0 8px",
  },
});

const darkTheme = createTheme({ palette:{ primary:{ main:"#00d4ff" }, type:"dark" } });

const FILTERS = [
  { key:"all",       label:"🌐 All" },
  { key:"watchlist", label:"⭐ Watchlist" },
  { key:"gainers",   label:"🚀 Gainers" },
  { key:"losers",    label:"📉 Losers" },
];

export default function CoinsTable() {
  const [coins, setCoins]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch]   = useState("");
  const [page, setPage]       = useState(1);
  const [filter, setFilter]   = useState("all");

  const { currency, symbol, isInWatchlist, addToWatchlist, removeFromWatchlist, watchlist, checkAlerts } = CryptoState();
  const classes  = useStyles();
  const history  = useHistory();

  useEffect(() => { injectCSS(); }, []);

  useEffect(() => {
    setLoading(true);
    axios.get(CoinList(currency)).then((r) => {
      setCoins(r.data || []);
      checkAlerts(r.data || []);
      setLoading(false);
    });
  }, [currency]);

  const getFiltered = () => {
    let list = coins.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.symbol.toLowerCase().includes(search.toLowerCase())
    );
    if (filter === "watchlist") list = list.filter((c) => isInWatchlist(c.id));
    if (filter === "gainers")   list = [...list].sort((a,b) => (b.price_change_percentage_24h||0) - (a.price_change_percentage_24h||0));
    if (filter === "losers")    list = [...list].sort((a,b) => (a.price_change_percentage_24h||0) - (b.price_change_percentage_24h||0));
    return list;
  };

  const topGainers = [...coins].sort((a,b) => (b.price_change_percentage_24h||0) - (a.price_change_percentage_24h||0)).slice(0,4);
  const topLosers  = [...coins].sort((a,b) => (a.price_change_percentage_24h||0) - (b.price_change_percentage_24h||0)).slice(0,4);

  const filtered = getFiltered();

  const handleStar = (e, coin) => {
    e.stopPropagation();
    isInWatchlist(coin.id) ? removeFromWatchlist(coin.id) : addToWatchlist(coin);
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <div className={`${classes.root} ct-section`}>
        <div className={classes.wrap}>

          {/* ── Gainers / Losers ─────────────────────────────────── */}
          {!loading && coins.length > 0 && (
            <div className={classes.glRow}>
              {[
                { title:"🚀 Top Gainers (24h)", data:topGainers, isGain:true },
                { title:"📉 Top Losers (24h)",  data:topLosers,  isGain:false },
              ].map(({ title, data, isGain }) => (
                <div key={title} className={classes.glColumn}>
                  <div className={classes.glTitle}>{title}</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                    {data.map((coin) => (
                      <div key={coin.id} className="gl-card" onClick={() => history.push(`/coins/${coin.id}`)}>
                        <img src={coin.image} alt={coin.name} style={{ width:32,height:32,borderRadius:"50%",flexShrink:0 }} onError={(e)=>e.target.style.display="none"} />
                        <div style={{ flex:1 }}>
                          <div style={{ fontFamily:"'Poppins',sans-serif",fontWeight:700,fontSize:13,color:"white" }}>{coin.symbol?.toUpperCase()}</div>
                          <div style={{ fontFamily:"'Poppins',sans-serif",fontSize:11,color:"rgba(180,220,255,0.4)" }}>{coin.name}</div>
                        </div>
                        <div>
                          <div style={{ fontFamily:"'Space Mono',monospace",fontSize:12,color:"white",textAlign:"right" }}>
                            {symbol}{coin.current_price?.toLocaleString(undefined,{maximumFractionDigits:2})}
                          </div>
                          <div style={{ fontFamily:"'Poppins',sans-serif",fontWeight:700,fontSize:12,color:isGain?"#00f5a0":"#ff4d6d",textAlign:"right" }}>
                            {isGain?"+":""}{(coin.price_change_percentage_24h||0).toFixed(2)}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── Table heading ────────────────────────────────────── */}
          <div className={classes.sectionLabel}>◈ Market Data</div>
          <div className={classes.sectionTitle}>Cryptocurrency Prices</div>

          {/* Search */}
          <div className={classes.searchWrap}>
            <input
              className={classes.input}
              placeholder="Search coin by name or symbol..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              style={{ outline:"none" }}
              onFocus={(e) => { e.target.style.borderColor="#00d4ff"; e.target.style.boxShadow="0 0 0 3px rgba(0,212,255,0.1)"; }}
              onBlur={(e) => { e.target.style.borderColor="rgba(0,212,255,0.18)"; e.target.style.boxShadow="none"; }}
            />
          </div>

          {/* Filter buttons */}
          <div className={classes.filterRow}>
            {FILTERS.map((f) => (
              <button key={f.key} className={`ct-filter-btn ${filter===f.key?"active":""}`}
                onClick={() => { setFilter(f.key); setPage(1); }}>
                {f.label}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className={classes.tableWrap}>
            {loading ? (
              <LinearProgress style={{ background:"rgba(0,212,255,0.1)" }} />
            ) : (
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr className="ct-head">
                    {["#","★","Coin","Price","24h Change","7d Change","Market Cap","Volume"].map((h) => (
                      <th key={h} style={{ textAlign: h==="Coin"||h==="#"||h==="★" ? "left" : "right" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={8} style={{ textAlign:"center", padding:"60px 0", color:"rgba(180,220,255,0.3)", fontFamily:"'Poppins',sans-serif", fontSize:13 }}>
                        {filter==="watchlist" ? "⭐ No coins in watchlist yet. Click ☆ to add!" : "No coins found."}
                      </td>
                    </tr>
                  ) : (
                    filtered.slice((page-1)*10, page*10).map((row, i) => {
                      const profit = (row.price_change_percentage_24h||0) >= 0;
                      const p7d    = (row.price_change_percentage_7d_in_currency||0) >= 0;
                      const starred = isInWatchlist(row.id);
                      const rank    = (page-1)*10 + i + 1;

                      return (
                        <tr key={row.id}
                          className={`ct-row ${profit?"ct-gainer-row":"ct-loser-row"}`}
                          onClick={() => history.push(`/coins/${row.id}`)}>

                          {/* Rank */}
                          <td style={{ padding:"14px 14px", width:44 }}>
                            <span style={{ fontFamily:"'Space Mono',monospace",fontSize:11,color:"rgba(180,220,255,0.35)",fontWeight:700 }}>
                              {rank <= 3 ? ["🥇","🥈","🥉"][rank-1] : `#${rank}`}
                            </span>
                          </td>

                          {/* Star */}
                          <td style={{ padding:"14px 6px", width:36 }}>
                            <Tooltip title={starred?"Remove from Watchlist":"Add to Watchlist"}>
                              <button className="ct-star-btn" onClick={(e) => handleStar(e,row)}>
                                {starred ? "⭐" : <span style={{ opacity:0.35 }}>☆</span>}
                              </button>
                            </Tooltip>
                          </td>

                          {/* Coin */}
                          <td style={{ padding:"14px 10px" }}>
                            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                              <div style={{ position:"relative" }}>
                                <img src={row.image} alt={row.name} style={{ width:38,height:38,borderRadius:"50%",border:`1.5px solid ${profit?"rgba(0,245,160,0.35)":"rgba(255,77,109,0.35)"}` }}
                                  onError={(e)=>e.target.style.display="none"} />
                              </div>
                              <div>
                                <div style={{ fontFamily:"'Poppins',sans-serif",fontWeight:700,fontSize:14,color:"white",letterSpacing:"0.3px" }}>
                                  {row.symbol?.toUpperCase()}
                                </div>
                                <div style={{ fontFamily:"'Poppins',sans-serif",fontSize:11,color:"rgba(180,220,255,0.4)",fontWeight:400 }}>
                                  {row.name}
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Price */}
                          <td style={{ textAlign:"right", padding:"14px 14px" }}>
                            <span style={{ fontFamily:"'Space Mono',monospace",fontSize:13,fontWeight:700,color:"white" }}>
                              {symbol}{numberWithCommas((row.current_price||0).toFixed(2))}
                            </span>
                          </td>

                          {/* 24h */}
                          <td style={{ textAlign:"right", padding:"14px 14px" }}>
                            <span style={{
                              display:"inline-flex", alignItems:"center", gap:4,
                              padding:"4px 10px", borderRadius:6,
                              background: profit?"rgba(0,245,160,0.1)":"rgba(255,77,109,0.1)",
                              color: profit?"#00f5a0":"#ff4d6d",
                              fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:12,
                              border:`1px solid ${profit?"rgba(0,245,160,0.2)":"rgba(255,77,109,0.2)"}`,
                            }}>
                              {profit ? "▲" : "▼"} {Math.abs(row.price_change_percentage_24h||0).toFixed(2)}%
                            </span>
                          </td>

                          {/* 7d */}
                          <td style={{ textAlign:"right", padding:"14px 14px" }}>
                            <span style={{ fontFamily:"'Poppins',sans-serif",fontWeight:600,fontSize:12,color:p7d?"#00f5a0":"#ff4d6d" }}>
                              {p7d?"+":""}{(row.price_change_percentage_7d_in_currency||0).toFixed(2)}%
                            </span>
                          </td>

                          {/* Market Cap */}
                          <td style={{ textAlign:"right", padding:"14px 14px" }}>
                            <span style={{ fontFamily:"'Poppins',sans-serif",fontSize:12,color:"rgba(180,220,255,0.7)",fontWeight:500 }}>
                              {symbol}{numberWithCommas(((row.market_cap||0)/1e6).toFixed(0))}M
                            </span>
                          </td>

                          {/* Volume */}
                          <td style={{ textAlign:"right", padding:"14px 16px" }}>
                            <span style={{ fontFamily:"'Poppins',sans-serif",fontSize:12,color:"rgba(180,220,255,0.5)",fontWeight:500 }}>
                              {symbol}{numberWithCommas(((row.total_volume||0)/1e6).toFixed(0))}M
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            )}
          </div>

          {/* Pagination */}
          <div className={classes.paginationWrap}>
            <Pagination
              count={Math.ceil(filtered.length/10)}
              className="ct-pagination"
              onChange={(_, v) => { setPage(v); window.scrollTo({ top:0, behavior:"smooth" }); }}
              page={page}
            />
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}