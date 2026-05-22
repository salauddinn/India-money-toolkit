import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Developer attribution signature in console
if (typeof window !== "undefined") {
  console.log(
    "%c India Money Toolkit %c by @salauddinn %c https://github.com/salauddinn/finance-calculator ",
    "background:#059669;color:#fff;padding:4px 6px;border-radius:4px 0 0 4px;font-weight:bold;font-family:sans-serif",
    "background:#d97706;color:#fff;padding:4px 6px;font-weight:bold;font-family:sans-serif",
    "background:#f3f4f6;color:#4b5563;padding:4px 6px;border-radius:0 4px 4px 0;font-family:sans-serif"
  );
}

createRoot(document.getElementById("root")!).render(<App />);
