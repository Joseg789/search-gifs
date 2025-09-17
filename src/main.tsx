import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import GifsApp from "./GifsApp";

// debemos tratar que el main sea lo mas limpio de logica y codigo posible
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GifsApp />
  </StrictMode>
);
