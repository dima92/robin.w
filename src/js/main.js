import "../styles/main.scss";

import { initBurger } from "./burger";
import { initTabs } from "./tabs";

document.addEventListener("DOMContentLoaded", () => {
  initBurger();
  initTabs();
});
