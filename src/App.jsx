import React from "react";
import Background from "./components/Backgroground";
import Forground from "./components/Forground";


function App() {
  return (
    <main className="relative w-full h-screen bg-zinc-800 overflow-hidden">
      <Background/>
      <Forground/>
    </main>
  );
}

export default App;

