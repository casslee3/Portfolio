import "../css/main.css";
import { initThemeToggle } from "./theme.js";
import { initMobileNav } from "./nav.js";
import { initMarquees } from "./marquee.js";
import { initMixBowl } from "./mix-bowl.js";
import { initCopyEmail } from "./copy-email.js";
import { initAutoplayVideos } from "./autoplay-video.js";

initThemeToggle(document.querySelector("[data-theme-toggle]"));
initMobileNav(document.querySelector("[data-nav-toggle]"));
initMarquees(document.querySelectorAll("[data-marquee]"));
initCopyEmail(document.querySelector("[data-copy-email]"));
initMixBowl(document.querySelector("[data-mix]"));
initAutoplayVideos(document.querySelectorAll("video[data-autoplay]"));
