"use client";

import { useState, useEffect, useRef } from "react";

export default function PhilosophySection() {
  const [isVisible, setIsVisible] = useState(false);
  const [lineHeight, setLineHeight] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (textRef.current && sectionRef.current) {
              const textRect = textRef.current.getBoundingClientRect();
              const sectionRect = sectionRef.current.getBoundingClientRect();
              const lineEnd = textRect.top - sectionRect.top - 60;
              setLineHeight(Math.max(0, lineEnd));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0E1012] flex items-center justify-center overflow-hidden h-[60vh] md:h-[80vh]"
    >
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ opacity: 0.02 }}
      >
        <div
          className="font-serif text-[#F2F2F2]"
          style={{
            fontSize: "80vw",
            lineHeight: 1,
            fontFamily: "serif",
          }}
        >
          泉
        </div>
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] bg-[#c22626] transition-all duration-1000 ease-out" style={{ height: isVisible ? `${lineHeight}px` : "0px" }} />

      <div
        ref={textRef}
        className="relative z-10 max-w-[640px] mx-auto px-6 text-center w-[90%] md:w-auto"
      >
        <div
          className="mb-6"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s",
          }}
        >
          <p className="font-manrope uppercase tracking-[0.2em] text-xs text-[#8A939E] mb-6" style={{ marginTop: "24px" }}>
            OUR CREED
          </p>
          <h2 className="font-dm-serif text-[2.5rem] md:text-[3.5rem] text-[#F2F2F2] leading-tight">
            WE DO NOT COOK<span className="text-[#c22626]">.</span>
            <br />
            WE REVEAL<span className="text-[#c22626]">.</span>
          </h2>
        </div>

        <div
          className="mt-8"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease-out 0.4s, transform 0.8s ease-out 0.4s",
          }}
        >
          <p className="font-manrope font-light text-[1.125rem] text-[#B0B3B8] leading-[1.8] w-full md:w-auto">
            Izumi is a dialogue between nature and the knife. We believe true flavor lies not in what is added, but in what is taken away. Every cut is a decision; every garnish is a necessity. This is the discipline of reduction.
          </p>
        </div>
      </div>
    </section>
  );
}

