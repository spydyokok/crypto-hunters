import { makeStyles } from "@material-ui/core";
import Homepage from "./Pages/HomePage";
import "./App.css";
import "./theme.css";
import { BrowserRouter, Route } from "react-router-dom";
import CoinPage from "./Pages/CoinPage";
import Header from "./components/Header";
import PortfolioPage from "./Pages/PortfolioPage";
import ComparePage from "./Pages/ComparePage";
import AlertsPage from "./Pages/AlertsPage";
import LeaderboardPage from "./Pages/LeaderboardPage";
import ChallengesPage from "./Pages/ChallengesPage";
import StakingPage from "./Pages/StakingPage";
import PredictionPage from "./Pages/PredictionPage";
import ConverterPage from "./Pages/ConverterPage";

const useStyles = makeStyles(() => ({
  App: {
    backgroundColor: "#020917",
    color: "#e0f4ff",
    minHeight: "100vh",
  },
}));

function App() {
  const classes = useStyles();
  return (
    <BrowserRouter>
      <div className={classes.App}>
        <Header />
        <Route path="/"           component={Homepage}      exact />
        <Route path="/coins/:id"  component={CoinPage}      exact />
        <Route path="/portfolio"  component={PortfolioPage} exact />
        <Route path="/compare"    component={ComparePage}   exact />
        <Route path="/alerts"     component={AlertsPage}    exact />
        <Route path="/leaderboard" component={LeaderboardPage} exact />
        <Route path="/challenges"  component={ChallengesPage}  exact />
        <Route path="/staking"     component={StakingPage}     exact />
        <Route path="/predict"     component={PredictionPage}  exact />
        <Route path="/converter"   component={ConverterPage}   exact />
      </div>
    </BrowserRouter>
  );
}

export default App;