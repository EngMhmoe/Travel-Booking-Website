import { createRoot } from "react-dom/client";

//import Components
import App from "./App.jsx";

//import style Sheets
import "./index.css";

//import BrowserRouter App
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
