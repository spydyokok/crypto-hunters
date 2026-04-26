import React from "react";

/* ── Neon glow container ──────────────────────────────────────────── */
export const NeonBox = ({ color = "#00d4ff", size = 48, radius, children, glow = true }) => (
  <div style={{
    width: size, height: size,
    borderRadius: radius ?? Math.round(size * 0.28),
    background: `linear-gradient(135deg, ${color}1a, ${color}08)`,
    border: `1px solid ${color}55`,
    boxShadow: glow ? `0 0 16px ${color}2a, inset 0 0 12px ${color}0d` : "none",
    display: "flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0, transition: "box-shadow .3s",
  }}>
    {children}
  </div>
);

/* ── SVG base ─────────────────────────────────────────────────────── */
const Svg = ({ size, children, viewBox = "0 0 24 24" }) => (
  <svg width={size} height={size} viewBox={viewBox} fill="none" xmlns="http://www.w3.org/2000/svg">
    {children}
  </svg>
);

/* ── Individual icons ─────────────────────────────────────────────── */

export const IcRocket = ({ size = 22, color = "#00f5a0" }) => (
  <Svg size={size}><path d="M12 2C12 2 7.5 5.5 7 13H10.5L8.5 22L12 19.5L15.5 22L13.5 13H17C16.5 5.5 12 2 12 2Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill={`${color}1a`}/><path d="M9.5 13C8 13 6.5 14 6.5 15.5C6.5 17 7.5 18 9.5 18" stroke={color} strokeWidth="1.2" strokeLinecap="round"/><path d="M14.5 13C16 13 17.5 14 17.5 15.5C17.5 17 16.5 18 14.5 18" stroke={color} strokeWidth="1.2" strokeLinecap="round"/><circle cx="12" cy="9" r="1.5" fill={color}/></Svg>
);

export const IcDiamond = ({ size = 22, color = "#00d4ff" }) => (
  <Svg size={size}><path d="M12 3L20.5 9.5L12 21L3.5 9.5L12 3Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill={`${color}1a`}/><path d="M3.5 9.5H20.5" stroke={color} strokeWidth="1" opacity=".45"/><path d="M8.5 9.5L12 3L15.5 9.5" stroke={color} strokeWidth="1" opacity=".45"/><path d="M9 9.5L12 21M15 9.5L12 21" stroke={color} strokeWidth=".7" opacity=".3"/></Svg>
);

export const IcBolt = ({ size = 22, color = "#ffd60a" }) => (
  <Svg size={size}><path d="M13 2L3.5 14H12.5L11 22L20.5 10H11.5L13 2Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill={`${color}1a`}/></Svg>
);

export const IcWave = ({ size = 22, color = "#a78bfa" }) => (
  <Svg size={size}><path d="M2 12C4 7.5 6 7.5 8 12C10 16.5 12 16.5 14 12C16 7.5 18 7.5 20 12C21 14 22 15 22 15" stroke={color} strokeWidth="2" strokeLinecap="round"/><path d="M2 7C4 3 6 3 8 7C10 11 12 11 14 7C16 3 18 3 20 7" stroke={color} strokeWidth="1.1" strokeLinecap="round" opacity=".35"/><path d="M2 17C4 13 6 13 8 17C10 21 12 21 14 17C16 13 18 13 20 17" stroke={color} strokeWidth="1.1" strokeLinecap="round" opacity=".35"/></Svg>
);

export const IcOracle = ({ size = 22, color = "#ff4d6d" }) => (
  <Svg size={size}><circle cx="12" cy="10.5" r="7" stroke={color} strokeWidth="1.5" fill={`${color}12`}/><path d="M7.5 19H16.5" stroke={color} strokeWidth="1.5" strokeLinecap="round"/><path d="M9 21.5H15" stroke={color} strokeWidth="1.5" strokeLinecap="round"/><path d="M9.5 7.5C10.5 6.5 13.5 6.5 14 8.5C14.5 10.5 12 11.5 12 13.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity=".7"/><circle cx="12" cy="15" r=".8" fill={color}/></Svg>
);

export const IcWhale = ({ size = 22, color = "#00d4ff" }) => (
  <Svg size={size}><path d="M3 14C3 14 4 10 8 10C10 10 11 11 12 11C14 11 14.5 9 16.5 9C19.5 9 21 12 21 14C21 17.5 18 19.5 15 19.5H9C6 19.5 3 17 3 14Z" stroke={color} strokeWidth="1.5" fill={`${color}15`}/><path d="M3 14C2 12 1.5 9 3 7C3 7 4 9.5 5 10.5" stroke={color} strokeWidth="1.2" strokeLinecap="round"/><path d="M18.5 9C18.5 7 20 5 22 6" stroke={color} strokeWidth="1.2" strokeLinecap="round"/><circle cx="9.5" cy="13.5" r="1" fill={color}/></Svg>
);

export const IcTrophy = ({ size = 22, color = "#ffd60a" }) => (
  <Svg size={size}><path d="M8 3H16V13C16 15.2 14.2 17 12 17C9.8 17 8 15.2 8 13V3Z" stroke={color} strokeWidth="1.5" fill={`${color}18`}/><path d="M8 5.5H5C5 5.5 4 9.5 7 11.5" stroke={color} strokeWidth="1.4" strokeLinecap="round"/><path d="M16 5.5H19C19 5.5 20 9.5 17 11.5" stroke={color} strokeWidth="1.4" strokeLinecap="round"/><path d="M9.5 17V20.5H14.5V17" stroke={color} strokeWidth="1.4" strokeLinecap="round"/><path d="M7 20.5H17" stroke={color} strokeWidth="1.5" strokeLinecap="round"/><circle cx="12" cy="10" r="1.5" fill={color} opacity=".6"/></Svg>
);

export const IcBell = ({ size = 22, color = "#ffd60a" }) => (
  <Svg size={size}><path d="M6 10C6 6.7 8.7 4 12 4C15.3 4 18 6.7 18 10V16H6V10Z" stroke={color} strokeWidth="1.5" fill={`${color}15`}/><path d="M4 16H20" stroke={color} strokeWidth="1.5" strokeLinecap="round"/><path d="M10 16C10 17.1 10.9 18 12 18C13.1 18 14 17.1 14 16" stroke={color} strokeWidth="1.3"/><path d="M12 4V2" stroke={color} strokeWidth="1.4" strokeLinecap="round"/></Svg>
);

export const IcStar = ({ size = 22, color = "#ffd60a" }) => (
  <Svg size={size}><path d="M12 2L14.9 9.1L22.5 9.8L17 14.6L18.7 22.1L12 18.2L5.3 22.1L7 14.6L1.5 9.8L9.1 9.1L12 2Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill={`${color}20`}/></Svg>
);

export const IcCheck = ({ size = 22, color = "#00f5a0" }) => (
  <Svg size={size}><circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.5" fill={`${color}12`}/><path d="M8 12L11 15L16 9" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></Svg>
);

export const IcClock = ({ size = 22, color = "#ffd60a" }) => (
  <Svg size={size}><circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.5" fill={`${color}10`}/><path d="M12 7V12L15 14" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></Svg>
);

export const IcShield = ({ size = 22, color = "#00d4ff" }) => (
  <Svg size={size}><path d="M12 3L20 7V13C20 17.5 16.5 21 12 22C7.5 21 4 17.5 4 13V7L12 3Z" stroke={color} strokeWidth="1.5" fill={`${color}12`} strokeLinejoin="round"/><path d="M9 12L11 14L15 10" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></Svg>
);

export const IcLock = ({ size = 22, color = "#ff4d6d" }) => (
  <Svg size={size}><rect x="5" y="11" width="14" height="10" rx="2" stroke={color} strokeWidth="1.5" fill={`${color}12`}/><path d="M8 11V7C8 4.8 9.8 3 12 3C14.2 3 16 4.8 16 7V11" stroke={color} strokeWidth="1.5"/><circle cx="12" cy="16" r="1.5" fill={color}/></Svg>
);

export const IcUnlock = ({ size = 22, color = "#00f5a0" }) => (
  <Svg size={size}><rect x="5" y="11" width="14" height="10" rx="2" stroke={color} strokeWidth="1.5" fill={`${color}12`}/><path d="M8 11V7C8 4.8 9.8 3 12 3C14.2 3 16 4.8 16 7" stroke={color} strokeWidth="1.5" strokeLinecap="round"/><circle cx="12" cy="16" r="1.5" fill={color}/></Svg>
);

export const IcChart = ({ size = 22, color = "#00d4ff" }) => (
  <Svg size={size}><polyline points="3,17 8,11 13,14 21,6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M3 17H21M3 6V17" stroke={color} strokeWidth="1" opacity=".28"/><circle cx="8" cy="11" r="1.6" fill={color} opacity=".6"/><circle cx="13" cy="14" r="1.6" fill={color} opacity=".6"/><circle cx="21" cy="6" r="1.6" fill={color} opacity=".6"/></Svg>
);

export const IcSwap = ({ size = 22, color = "#00f5a0" }) => (
  <Svg size={size}><path d="M7 4L3 8L7 12" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M3 8H17C18.7 8 20 9.3 20 11V12" stroke={color} strokeWidth="1.5" strokeLinecap="round"/><path d="M17 20L21 16L17 12" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M21 16H7C5.3 16 4 14.7 4 13V12" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></Svg>
);

export const IcAI = ({ size = 22, color = "#a78bfa" }) => (
  <Svg size={size}><rect x="5" y="5" width="14" height="14" rx="4" stroke={color} strokeWidth="1.5" fill={`${color}10`}/><circle cx="9" cy="10" r="1.5" fill={color}/><circle cx="15" cy="10" r="1.5" fill={color}/><path d="M8.5 14C9.5 15.5 14.5 15.5 15.5 14" stroke={color} strokeWidth="1.4" strokeLinecap="round"/><path d="M12 5V3M12 21V19M5 12H3M21 12H19" stroke={color} strokeWidth="1.4" strokeLinecap="round"/></Svg>
);

export const IcGamepad = ({ size = 22, color = "#ff4d6d" }) => (
  <Svg size={size}><rect x="2" y="8" width="20" height="12" rx="5" stroke={color} strokeWidth="1.5" fill={`${color}12`}/><path d="M9 14H11M10 13V15" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><circle cx="15.5" cy="13" r="1" fill={color}/><circle cx="15.5" cy="15" r="1" fill={color}/><path d="M8 8V5C8 4 9 3 12 3C15 3 16 4 16 5V8" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity=".5"/></Svg>
);

export const IcLeaderboard = ({ size = 22, color = "#ffd60a" }) => (
  <Svg size={size}><rect x="3" y="12" width="4" height="9" rx="1" stroke={color} strokeWidth="1.4" fill={`${color}15`}/><rect x="10" y="7" width="4" height="14" rx="1" stroke={color} strokeWidth="1.4" fill={`${color}20`}/><rect x="17" y="15" width="4" height="6" rx="1" stroke={color} strokeWidth="1.4" fill={`${color}15`}/><circle cx="12" cy="4" r="1.8" stroke={color} strokeWidth="1.2" fill={`${color}30`}/></Svg>
);

export const IcPortfolio = ({ size = 22, color = "#00d4ff" }) => (
  <Svg size={size}><rect x="3" y="7" width="18" height="14" rx="2" stroke={color} strokeWidth="1.5" fill={`${color}12`}/><path d="M8 7V5C8 3.9 8.9 3 10 3H14C15.1 3 16 3.9 16 5V7" stroke={color} strokeWidth="1.4"/><path d="M3 13H21" stroke={color} strokeWidth="1" opacity=".32"/><path d="M10 13V15M14 13V15" stroke={color} strokeWidth="1.6" strokeLinecap="round"/></Svg>
);

export const IcCompare = ({ size = 22, color = "#00d4ff" }) => (
  <Svg size={size}><rect x="2" y="4" width="9" height="16" rx="2" stroke={color} strokeWidth="1.4" fill={`${color}12`}/><rect x="13" y="4" width="9" height="16" rx="2" stroke={color} strokeWidth="1.4" fill={`${color}08`}/><path d="M5.5 9H9M5.5 12H8M5.5 15H9" stroke={color} strokeWidth="1.1" strokeLinecap="round" opacity=".55"/><path d="M15 9H20M15 12H18.5M15 15H20" stroke={color} strokeWidth="1.1" strokeLinecap="round" opacity=".38"/></Svg>
);

export const IcWallet = ({ size = 22, color = "#00d4ff" }) => (
  <Svg size={size}><rect x="2" y="6" width="20" height="14" rx="3" stroke={color} strokeWidth="1.5" fill={`${color}10`}/><path d="M2 10H22" stroke={color} strokeWidth="1.2" opacity=".38"/><circle cx="17" cy="15" r="2" stroke={color} strokeWidth="1.3" fill={`${color}20`}/><path d="M6 6V4C6 3 7 2 8 2H18" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></Svg>
);

export const IcArrowUp = ({ size = 16, color = "#00f5a0" }) => (
  <Svg size={size}><path d="M12 19V5M5 12L12 5L19 12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></Svg>
);

export const IcArrowDown = ({ size = 16, color = "#ff4d6d" }) => (
  <Svg size={size}><path d="M12 5V19M5 12L12 19L19 12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></Svg>
);

export const IcVolume = ({ size = 22, color = "#00d4ff" }) => (
  <Svg size={size}><rect x="3" y="10" width="3" height="11" rx="1" fill={color} opacity=".45"/><rect x="8" y="6" width="3" height="15" rx="1" fill={color} opacity=".65"/><rect x="13" y="3" width="3" height="18" rx="1" fill={color} opacity=".9"/><rect x="18" y="7" width="3" height="14" rx="1" fill={color} opacity=".55"/></Svg>
);

export const IcMcap = ({ size = 22, color = "#00d4ff" }) => (
  <Svg size={size}><circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.5" fill={`${color}10`}/><path d="M12 8V6M12 18V16" stroke={color} strokeWidth="1.3" strokeLinecap="round"/><path d="M9 10C9 8.9 10.3 8 12 8C13.7 8 15 8.9 15 10C15 11.1 14 11.7 12 12.2C10 12.7 9 13.5 9 14.5C9 15.6 10.3 16.5 12 16.5C13.7 16.5 15 15.6 15 14.5" stroke={color} strokeWidth="1.4" strokeLinecap="round"/></Svg>
);

export const IcSignalUp = ({ size = 22, color = "#00f5a0" }) => (
  <Svg size={size}><circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.5" fill={`${color}10`}/><path d="M8.5 15L12 8.5L15.5 15" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M9.5 15H14.5" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></Svg>
);

export const IcSignalDown = ({ size = 22, color = "#ff4d6d" }) => (
  <Svg size={size}><circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.5" fill={`${color}10`}/><path d="M8.5 9L12 15.5L15.5 9" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M9.5 9H14.5" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></Svg>
);

export const IcSignalHold = ({ size = 22, color = "#ffd60a" }) => (
  <Svg size={size}><circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.5" fill={`${color}10`}/><path d="M7.5 12H16.5" stroke={color} strokeWidth="2.2" strokeLinecap="round"/></Svg>
);

/* ── Pre-built neon icon boxes ─────────────────────────────────────── */
export const NeonRocket    = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#00f5a0"><IcRocket    size={ic} color="#00f5a0"/></NeonBox>;
export const NeonDiamond   = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#00d4ff"><IcDiamond   size={ic} color="#00d4ff"/></NeonBox>;
export const NeonBolt      = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#ffd60a"><IcBolt      size={ic} color="#ffd60a"/></NeonBox>;
export const NeonOracle    = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#ff4d6d"><IcOracle    size={ic} color="#ff4d6d"/></NeonBox>;
export const NeonWhale     = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#00d4ff"><IcWhale     size={ic} color="#00d4ff"/></NeonBox>;
export const NeonWave      = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#a78bfa"><IcWave      size={ic} color="#a78bfa"/></NeonBox>;
export const NeonTrophy    = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#ffd60a"><IcTrophy    size={ic} color="#ffd60a"/></NeonBox>;
export const NeonBell      = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#ffd60a"><IcBell      size={ic} color="#ffd60a"/></NeonBox>;
export const NeonStake     = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#00d4ff"><IcShield    size={ic} color="#00d4ff"/></NeonBox>;
export const NeonAI        = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#a78bfa"><IcAI        size={ic} color="#a78bfa"/></NeonBox>;
export const NeonSwap      = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#00f5a0"><IcSwap      size={ic} color="#00f5a0"/></NeonBox>;
export const NeonGamepad   = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#ff4d6d"><IcGamepad   size={ic} color="#ff4d6d"/></NeonBox>;
export const NeonLeaderboard = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#ffd60a"><IcLeaderboard size={ic} color="#ffd60a"/></NeonBox>;
export const NeonCompare   = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#00d4ff"><IcCompare   size={ic} color="#00d4ff"/></NeonBox>;
export const NeonPortfolio = ({ sz = 52, ic = 24 }) => <NeonBox size={sz} color="#00d4ff"><IcPortfolio size={ic} color="#00d4ff"/></NeonBox>;