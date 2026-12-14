import { createRoot } from "react-dom/client";
import { WorldScene } from "./scene/WorldScene";
import { HUD } from "./ui/HUD";
import "./ui/style.css";
createRoot(document.getElementById("root")!).render(
  <>
    <WorldScene />
    <HUD />
  </>,
);
