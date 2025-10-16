"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./header.css";

export default function Header() {
  const nameTitle = useRef<HTMLInputElement>(null);
  const nameSubTitle = useRef<HTMLInputElement>(null);
  const nameDescription = useRef<HTMLInputElement>(null);
  const sam = useRef<HTMLInputElement>(null);

  useGSAP(() => {
    gsap.to("#header", { visibility: "visible", duration: 0 });
    gsap.from(nameTitle.current, { opacity: 0, duration: 4, delay: 1 });
    gsap.from(nameSubTitle.current, { opacity: 0, duration: 2, delay: 2.5 });
    gsap.from(nameSubTitle.current, { y: "-200%", duration: 2.5, delay: 1 });
    gsap.from(nameDescription.current, {
      y: "1000%",
      duration: 3,
      delay: 3,
    });
  }, []);
  useEffect(() => {
    const scrollLeft = () => {
      const scrl = window.scrollY;
      if (sam.current) {
        sam.current.style.left = "-" + scrl + "px";
        const opc = 1 - scrl / 800;
        sam.current.style.opacity = opc.toString();
      }
    };

    window.addEventListener("scroll", scrollLeft);
    return () => window.removeEventListener("scroll", scrollLeft);
  }, []);

  return (
    <>
      <div id="header" style={{ visibility: "hidden" }}>
        <div id="sam" ref={sam}>
          <div id="nameTitle">
            <Link href={`./`}>
              <div ref={nameTitle} id="nameTitleInline">
                <h3 className="agraham">S A M . LTV</h3>
                <div ref={nameSubTitle}>
                  <p className="small_courier">Sound Design & Music</p>
                  <p className="small_courier">Production</p>
                  <p className="small_courier">Audio Engineering</p>
                  <p className="small_courier">Creative Coding</p>
                  <p className="small_courier">Events</p>
                </div>
              </div>
            </Link>
          </div>
          {/* <div id="nameSubTitle">
            <p ref={nameDescription} className="small_courier">
              Audio engineer, sound designer, and musician based in Berlin. With
              a background in acoustic research, live sound, and classical,
              electronic and industrial music, I work across a broad spectrum of
              realityes, from theatre to club, film and live performances.
              Blending technology and art.
            </p>
          </div> */}
        </div>
      </div>
    </>
  );
}
