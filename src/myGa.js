// src/analytics.js
import ReactGA from "react-ga4";

export const initGA = () => {
  ReactGA.initialize("G-43SGWP41RE"); // Replace with your ID
};

export const trackPageView = (path) => {
  ReactGA.send({ hitType: "pageview", page: path });
};