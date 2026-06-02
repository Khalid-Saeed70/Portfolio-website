"use client";

import { useEffect } from "react";

export default function CursorGlow() {

  useEffect(() => {

    const glow = document.getElementById("cursor-glow");

    const move = (e) => {

      glow.style.left = `${e.clientX}px`;

      glow.style.top = `${e.clientY}px`;
    };

    window.addEventListener("mousemove", move);

    return () =>
      window.removeEventListener("mousemove", move);

  }, []);

  return (

    <div
      id="cursor-glow"
      className="fixed w-40 h-40 bg-cyan-500/20 blur-3xl rounded-full pointer-events-none z-[999]"
    ></div>

  );
}