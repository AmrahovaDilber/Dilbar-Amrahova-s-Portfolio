import { useEffect } from "react";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

const isHomePath = (): boolean => {
  const path = window.location.pathname.replace(/\/+$/, "");
  return path === "" || path === "/index.html";
};

const App: React.FC = () => {
  useEffect(() => {
    document.getElementById("loader")?.classList.add("hidden");
  }, []);

  return isHomePath() ? <Home /> : <NotFound />;
};

export default App;
