import { useState } from "react";
import Home from "./pages/home";

function App() {
  const [sessionId] = useState("user-1");

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "white" }}>
      <Home sessionId={sessionId} />
    </div>
  );
}

export default App;
