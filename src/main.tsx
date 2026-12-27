import "./index.css";
import { initVolexIslam } from "./volex";

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initVolexIslam);
} else {
  initVolexIslam();
}
