import React, { createContext, useContext, useEffect, useState } from "react";

const Crypto = createContext();

const STARTING_BALANCE = 10000;

const CryptoContext = ({ children }) => {
  const [currency, setCurrency] = useState("INR");
  const [symbol, setSymbol] = useState("₹");

  const [wallet, setWallet] = useState(() => {
    const saved = localStorage.getItem("wallet");
    return saved ? parseFloat(saved) : STARTING_BALANCE;
  });

  const [portfolio, setPortfolio] = useState(() => {
    const saved = localStorage.getItem("portfolio");
    return saved ? JSON.parse(saved) : {};
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem("watchlist");
    return saved ? JSON.parse(saved) : [];
  });

  const [alerts, setAlerts] = useState(() => {
    const saved = localStorage.getItem("priceAlerts");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (currency === "INR") setSymbol("₹");
    else if (currency === "USD") setSymbol("$");
  }, [currency]);

  useEffect(() => { localStorage.setItem("wallet", wallet); }, [wallet]);
  useEffect(() => { localStorage.setItem("portfolio", JSON.stringify(portfolio)); }, [portfolio]);
  useEffect(() => { localStorage.setItem("transactions", JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem("watchlist", JSON.stringify(watchlist)); }, [watchlist]);
  useEffect(() => { localStorage.setItem("priceAlerts", JSON.stringify(alerts)); }, [alerts]);

  // ── Watchlist ─────────────────────────────────────────────────────
  const addToWatchlist = (coin) => {
    if (!watchlist.find((c) => c.id === coin.id)) {
      setWatchlist((prev) => [...prev, { id: coin.id, name: coin.name, symbol: coin.symbol, image: coin.image }]);
    }
  };

  const removeFromWatchlist = (coinId) => {
    setWatchlist((prev) => prev.filter((c) => c.id !== coinId));
  };

  const isInWatchlist = (coinId) => watchlist.some((c) => c.id === coinId);

  // ── Price Alerts ──────────────────────────────────────────────────
  const addAlert = (coin, targetPrice, condition) => {
    const alert = {
      id: Date.now(),
      coinId: coin.id,
      coinName: coin.name,
      coinSymbol: coin.symbol,
      coinImage: coin.image,
      targetPrice: parseFloat(targetPrice),
      condition,
      triggered: false,
      createdAt: new Date().toISOString(),
    };
    setAlerts((prev) => [alert, ...prev]);
  };

  const removeAlert = (alertId) => {
    setAlerts((prev) => prev.filter((a) => a.id !== alertId));
  };

  const checkAlerts = (coins) => {
    let updated = false;
    const newAlerts = alerts.map((alert) => {
      if (alert.triggered) return alert;
      const coin = coins.find((c) => c.id === alert.coinId);
      if (!coin) return alert;
      const triggered =
        (alert.condition === "above" && coin.current_price >= alert.targetPrice) ||
        (alert.condition === "below" && coin.current_price <= alert.targetPrice);
      if (triggered) {
        updated = true;
        if (Notification.permission === "granted") {
          new Notification(`🔔 ${alert.coinName} Alert!`, {
            body: `Price is now ${alert.condition} ${alert.targetPrice}! Current: ${coin.current_price}`,
          });
        }
        return { ...alert, triggered: true };
      }
      return alert;
    });
    if (updated) setAlerts(newAlerts);
  };

  // ── Buy / Sell ────────────────────────────────────────────────────
  const buyCoin = (coin, amountSpend) => {
    if (amountSpend <= 0) return { success: false, message: "Enter a valid amount." };
    if (amountSpend > wallet) return { success: false, message: "Insufficient balance!" };

    const coinQty = amountSpend / coin.current_price;
    const existing = portfolio[coin.id];
    const prevQty = existing?.amount ?? 0;
    const prevAvg = existing?.avgBuyPrice ?? 0;
    const newQty = prevQty + coinQty;
    const newAvg = (prevAvg * prevQty + coin.current_price * coinQty) / newQty;

    const newPortfolio = {
      ...portfolio,
      [coin.id]: { amount: newQty, avgBuyPrice: newAvg, name: coin.name, symbol: coin.symbol, image: coin.image },
    };

    const tx = {
      id: Date.now(), type: "BUY", coinId: coin.id, coinName: coin.name,
      coinSymbol: coin.symbol, coinImage: coin.image, price: coin.current_price,
      quantity: coinQty, total: amountSpend, date: new Date().toISOString(),
    };

    setWallet((prev) => prev - amountSpend);
    setPortfolio(newPortfolio);
    setTransactions((prev) => [tx, ...prev]);
    return { success: true, message: `Bought ${coinQty.toFixed(6)} ${coin.symbol.toUpperCase()}!` };
  };

  const sellCoin = (coin, coinQty) => {
    if (coinQty <= 0) return { success: false, message: "Enter a valid quantity." };
    const holding = portfolio[coin.id];
    if (!holding || holding.amount < coinQty)
      return { success: false, message: "Not enough coins to sell!" };

    const saleValue = coinQty * coin.current_price;
    const remaining = holding.amount - coinQty;
    const newPortfolio = { ...portfolio };
    if (remaining < 0.000001) delete newPortfolio[coin.id];
    else newPortfolio[coin.id] = { ...holding, amount: remaining };

    const tx = {
      id: Date.now(), type: "SELL", coinId: coin.id, coinName: coin.name,
      coinSymbol: coin.symbol, coinImage: coin.image, price: coin.current_price,
      quantity: coinQty, total: saleValue, date: new Date().toISOString(),
    };

    setWallet((prev) => prev + saleValue);
    setPortfolio(newPortfolio);
    setTransactions((prev) => [tx, ...prev]);
    return { success: true, message: `Sold for ${symbol}${saleValue.toFixed(2)}!` };
  };

  return (
    <Crypto.Provider value={{
      currency, setCurrency, symbol,
      wallet, portfolio, transactions, buyCoin, sellCoin, STARTING_BALANCE,
      watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist,
      alerts, addAlert, removeAlert, checkAlerts,
    }}>
      {children}
    </Crypto.Provider>
  );
};

export default CryptoContext;
export const CryptoState = () => useContext(Crypto);