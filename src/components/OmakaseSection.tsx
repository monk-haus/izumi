"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function OmakaseSection() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const checkBreakpoint = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };
    checkBreakpoint();
    window.addEventListener("resize", checkBreakpoint);

    if (!isMobile && !isTablet && sectionRef.current && imageRef.current && textRef.current) {
      const handleScroll = () => {
        if (sectionRef.current && imageRef.current && textRef.current) {
          const rect = sectionRef.current.getBoundingClientRect();
          const sectionTop = rect.top + window.scrollY;
          const scrollProgress = (window.scrollY - sectionTop + window.innerHeight) / (window.innerHeight * 0.8);
          
          if (scrollProgress > 0 && scrollProgress < 1) {
            const imageOffset = scrollProgress * 50 * 0.5;
            const textOffset = scrollProgress * 100;
            imageRef.current.style.transform = `translateY(${imageOffset}px)`;
            textRef.current.style.transform = `translateY(${textOffset}px)`;
          }
        }
      };
      
      handleScroll();
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", checkBreakpoint);
      };
    }

    if (!isMobile && !isTablet && ctaRef.current) {
      const handleMouseMove = (e: MouseEvent) => {
        if (ctaRef.current) {
          const rect = ctaRef.current.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          setMousePosition({ x: x * 0.1, y: y * 0.1 });
        }
      };

      const handleMouseLeave = () => {
        setMousePosition({ x: 0, y: 0 });
      };

      ctaRef.current.addEventListener("mousemove", handleMouseMove);
      ctaRef.current.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        if (ctaRef.current) {
          ctaRef.current.removeEventListener("mousemove", handleMouseMove);
          ctaRef.current.removeEventListener("mouseleave", handleMouseLeave);
        }
        window.removeEventListener("resize", checkBreakpoint);
      };
    }

    return () => {
      window.removeEventListener("resize", checkBreakpoint);
    };
  }, [isMobile, isTablet]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{
        height: isMobile ? "auto" : isTablet ? "auto" : "80vh",
        minHeight: isMobile ? "100vh" : isTablet ? "100vh" : "auto",
      }}
    >
      <div className={`relative w-full h-full ${isMobile ? "flex flex-col" : isTablet ? "flex flex-col" : "flex"}`}>
        {isTablet ? (
          <>
            <div
              ref={imageRef}
              className="w-full"
              style={{
                height: "45vh",
                backgroundImage: "url(/assets/images/omakase-chef-hands.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "grayscale(100%) contrast(1.2)",
              }}
            >
              <div className="absolute inset-0 bg-[#0E1012] opacity-10" />
            </div>
            <div
              ref={textRef}
              className="w-full bg-[#0E1012]"
              style={{
                paddingLeft: "60px",
                paddingRight: "60px",
                paddingTop: "80px",
                paddingBottom: "80px",
              }}
            >
              <div className="max-w-[600px] mx-auto">
                <div className="border-t-2 border-[#c22626] w-fit mb-8" />
                <h2 className="font-dm-serif text-[#F2F2F2] mb-4" style={{ fontSize: "4rem", lineHeight: "1.1" }}>
                  OMAKASE.
                </h2>
                <p className="font-manrope uppercase tracking-[0.25em] text-sm text-[#c22626] mb-6">
                  THE ART OF SURRENDER
                </p>
                <p className="font-manrope font-light text-base text-[#B0B3B8] mb-8 leading-relaxed">
                  Omakase translates to 'I leave it up to you.' It is a dining experience built entirely on trust. There is no menu. Our Head Chef curates a 14-course journey based strictly on the morning's catch and the season's mood. Seating is limited to 8 guests per evening at the counter.
                </p>
                <div className="grid grid-cols-2 gap-8 mb-8">
                  <div>
                    <p className="font-manrope uppercase text-xs tracking-wider text-[#8A939E] mb-2">DURATION</p>
                    <p className="font-manrope text-base text-[#F2F2F2]">2.5 Hours</p>
                  </div>
                  <div>
                    <p className="font-manrope uppercase text-xs tracking-wider text-[#8A939E] mb-2">AVAILABILITY</p>
                    <p className="font-manrope text-base text-[#F2F2F2]">Thu — Sun Only</p>
                  </div>
                </div>
                <a
                  href="#omakase"
                  className="inline-flex items-center gap-2 text-[#F2F2F2] font-manrope font-medium hover:text-[#c22626] transition-colors group"
                >
                  REQUEST A SEAT
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </>
        ) : isMobile ? (
          <>
            <div
              ref={imageRef}
              className="w-full"
              style={{
                aspectRatio: "4 / 5",
                backgroundImage: "url(/assets/images/omakase-chef-hands.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "grayscale(100%) contrast(1.2)",
                boxShadow: "0px 20px 40px -10px #0E1012",
              }}
            >
              <div className="absolute inset-0 bg-[#0E1012] opacity-10" />
            </div>
            <div
              ref={textRef}
              className="w-full bg-[#0E1012]"
              style={{
                padding: "24px",
              }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-[#c22626] flex-shrink-0" style={{ width: "2px", height: "40px" }} />
                <h2 className="font-dm-serif text-[#F2F2F2]" style={{ fontSize: "3rem", lineHeight: "1.1" }}>
                  OMAKASE
                </h2>
              </div>
              <p className="font-manrope uppercase tracking-[0.25em] text-sm text-[#c22626] mb-4">
                THE ART OF SURRENDER
              </p>
              <p className="font-manrope font-light text-[#B0B3B8] mb-6" style={{ fontSize: "1rem", lineHeight: "1.6" }}>
                Omakase translates to 'I leave it up to you.' It is a dining experience built entirely on trust. There is no menu. Our Head Chef curates a 14-course journey based strictly on the morning's catch and the season's mood. Seating is limited to 8 guests per evening at the counter.
              </p>
              <div className="flex gap-3 mb-10">
                <span className="border border-[#2A2E35] text-[#8A939E] font-manrope text-sm px-4 py-2 rounded-full">
                  2.5 Hours
                </span>
                <span className="border border-[#2A2E35] text-[#8A939E] font-manrope text-sm px-4 py-2 rounded-full">
                  Thu-Sun Only
                </span>
              </div>
              <button className="w-full bg-[#16181C] text-[#F2F2F2] font-manrope font-medium py-3 px-6 rounded transition-colors hover:bg-[#1a1c20]">
                REQUEST A SEAT
              </button>
            </div>
          </>
        ) : (
          <>
            <div
              ref={textRef}
              className="absolute left-0 bg-[#0E1012] z-10"
              style={{
                width: "50%",
                height: "100%",
                padding: "80px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                marginRight: "-10%",
                top: "-15%",
              }}
            >
              <div className="border-t-2 border-[#c22626] mb-8" style={{ width: "fit-content" }} />
              <h2 className="font-dm-serif text-[#F2F2F2] mb-4" style={{ fontSize: "5rem", lineHeight: "1.1" }}>
                OMAKASE.
              </h2>
              <p className="font-manrope uppercase tracking-[0.25em] text-sm text-[#c22626] mb-6">
                THE ART OF SURRENDER
              </p>
              <p className="font-manrope font-light text-base text-[#B0B3B8] mb-8 leading-relaxed">
                Omakase translates to 'I leave it up to you.' It is a dining experience built entirely on trust. There is no menu. Our Head Chef curates a 14-course journey based strictly on the morning's catch and the season's mood. Seating is limited to 8 guests per evening at the counter.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <p className="font-manrope uppercase text-xs tracking-wider text-[#8A939E] mb-2">DURATION</p>
                  <p className="font-manrope text-base text-[#F2F2F2]">2.5 Hours</p>
                </div>
                <div>
                  <p className="font-manrope uppercase text-xs tracking-wider text-[#8A939E] mb-2">AVAILABILITY</p>
                  <p className="font-manrope text-base text-[#F2F2F2]">Thu — Sun Only</p>
                </div>
              </div>
              <a
                ref={ctaRef}
                href="#omakase"
                className="inline-flex items-center gap-2 text-[#F2F2F2] font-manrope font-medium hover:text-[#c22626] transition-colors group"
                style={{
                  transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
                  transition: "transform 0.1s ease-out",
                }}
              >
                REQUEST A SEAT
                <svg
                  className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            <div
              ref={imageRef}
              className="absolute right-0 top-0"
              style={{
                width: "60%",
                height: "100%",
                backgroundImage: "url(/assets/images/omakase-chef-hands.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "grayscale(100%) contrast(1.2)",
              }}
            >
              <div className="absolute inset-0 bg-[#0E1012] opacity-10" />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
