import React from "react";
import { Container, makeStyles, Typography } from "@material-ui/core";
import Carousel from "./Carousel";

const useStyles = makeStyles((theme) => ({
  banner: {
    backgroundImage: "url(./banner2.jpg)",
  },
  bannerContent: {
    height: 400,
    display: "flex",
    flexDirection: "column",
    paddingTop: 25,
    justifyContent: "space-around",
  },
  tagline: {
    display: "flex",
    height: "40%",
    flexDirection: "column",
    justifyContent: "center",
    textAlign: "center",
  },
  carousel: {
    height: "50%",
    display: "flex",
    alignItems: "center",
  },
  teamSection: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
    flexWrap: "wrap",
  },
  teamLabel: {
    fontSize: 11,
    color: "rgba(255,255,255,0.35)",
    fontFamily: "Montserrat",
    textTransform: "uppercase",
    letterSpacing: "2px",
    marginRight: 4,
  },
  teamDot: {
    color: "#eebc1d",
    fontSize: 10,
    margin: "0 2px",
  },
  teamName: {
    fontSize: 12,
    fontFamily: "Montserrat",
    fontWeight: 600,
    color: "rgba(255,255,255,0.6)",
    letterSpacing: "0.5px",
    textTransform: "capitalize",
    transition: "color 0.2s",
    "&:hover": {
      color: "#eebc1d",
    },
  },
}));

function Banner() {
  const classes = useStyles();

  const team = ["Abhishek Sharma", "Yatharth Singh", "Tarun Kumar"];

  return (
    <div className={classes.banner}>
      <Container className={classes.bannerContent}>
        <div className={classes.tagline}>
          <Typography
            variant="h2"
            style={{
              fontWeight: "bold",
              marginBottom: 15,
              fontFamily: "Montserrat",
            }}
          >
            Crypto Hunter
          </Typography>
          <Typography
            variant="subtitle2"
            style={{
              color: "darkgrey",
              textTransform: "capitalize",
              fontFamily: "Montserrat",
            }}
          >
            Get all the Info regarding your favorite Crypto Currency
          </Typography>

          {/* Team Credits */}
          <div className={classes.teamSection}>
            <span className={classes.teamLabel}>Built by</span>
            {team.map((name, i) => (
              <React.Fragment key={name}>
                <span className={classes.teamName}>{name}</span>
                {i < team.length - 1 && (
                  <span className={classes.teamDot}>✦</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
        <Carousel />
      </Container>
    </div>
  );
}

export default Banner;