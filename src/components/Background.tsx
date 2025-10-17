"use client";
import WaveRotate from "../animations/WaveRotate";
import { NextReactP5Wrapper } from "@p5-wrapper/next";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Background() {
  useGSAP(() => {
    gsap.from("#background_animation", { opacity: 0, duration: 1 });
  }, []);

  return (
    <>
      <div
        id="background_animation"
        style={{
          height: "100vh",
          minHeight: "550px",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: -1,
          maxWidth: "100vw",
          overflow: "hidden",
        }}
      >
        <NextReactP5Wrapper sketch={WaveRotate} id="canvas" />
      </div>
    </>
  );
}
