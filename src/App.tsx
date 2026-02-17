import { useState } from "react";
import Boot from "./pages/Boot";
import RdTemplate from "./pages/RdTemplate";

export default function App() {
  const [started, setStarted] = useState(false);

  if (!started) {
    return <Boot onDone={() => setStarted(true)} />;
  }

  return <RdTemplate />;
}
