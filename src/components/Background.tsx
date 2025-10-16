"use client";
import WaveRotate from "../animations/WaveRotate";

import { NextReactP5Wrapper } from "@p5-wrapper/next";

// import WaveSimple from "../animations/WaveSimple";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Background() {
  useGSAP(() => {
    gsap.from("#background_animation", { opacity: 0, duration: 1 });
  }, []);

  // Keep ref updated whenever state changes

  return (
    <>
      {/* <div className="fixed right-0 bottom-0 mr-1 ">
        <input
          className="z-100"
          type="range"
          value={speed}
          min={0.0001}
          max={0.01}
          step={0.00001}
          onChange={(e) => {
            setSpeed(+e.target.value);
            console.log(e.target.value);
          }}
        ></input>
      </div> */}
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
        {/* ) : navigator.userAgent.includes("iPhone") ||
          navigator.userAgent.includes("Mozzilla") ? (
          <NextReactP5Wrapper sketch={WaveComplex} id="canvas" />
        ) : (
          <NextReactP5Wrapper sketch={WaveSimple} id="canvas" />
        )} */}
      </div>
    </>
  );
}
