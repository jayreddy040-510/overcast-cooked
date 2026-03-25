"use client";

import { useState } from "react";
import { Footer } from "@/components/Footer";
import { Header, type AppMode } from "@/components/Header";
import { Lobby } from "@/components/Lobby";

export default function Home() {
  const [mode, setMode] = useState<AppMode>("student");

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Header mode={mode} onModeChange={setMode} />
      <Lobby mode={mode} />
      <Footer />
    </div>
  );
}
