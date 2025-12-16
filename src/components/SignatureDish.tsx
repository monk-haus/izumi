"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function SignatureDish() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkBreakpoint = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };
    checkBreakpoint();
    window.addEventListener("resize", checkBreakpoint);

    const img = imageRef.current?.querySelector('.signature-dish-img') as HTMLImageElement | null;
    if (img && imageRef.current) {
      const updateBackground = () => {
        if (imageRef.current) {
          imageRef.current.style.backgroundImage = `url(${img.src})`;
        }
      };
      
      if (img.complete) {
        updateBackground();
      } else {
        img.addEventListener("load", updateBackground);
        return () => {
          img.removeEventListener("load", updateBackground);
          window.removeEventListener("resize", checkBreakpoint);
        };
      }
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
        height: isMobile ? "80vh" : isTablet ? "60vh" : "90vh",
      }}
    >
      <div
        ref={imageRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: !isMobile && !isTablet ? "fixed" : "scroll",
          height: !isMobile && !isTablet ? "120%" : "100%",
          transform: "scale(1)",
          transformOrigin: "center center",
          transition: "transform 0.5s ease-out",
          willChange: isMobile || isTablet ? "auto" : "transform",
          animation: isMobile ? "pulse 5s ease-in-out infinite" : "none",
        }}
      >
        <picture className="absolute inset-0 opacity-0 pointer-events-none">
          <source
            media="(max-width: 767px)"
            srcSet="/assets/images/moriawase-mobile.jpg"
          />
          <source
            media="(min-width: 768px) and (max-width: 1023px)"
            srcSet="/assets/images/moriawase-tablet.jpg"
          />
          <source
            media="(min-width: 1024px)"
            srcSet="/assets/images/moriawase.jpg"
          />
          <img
            className="signature-dish-img"
            src="/assets/images/moriawase.jpg"
            alt="Izumi Moriawase"
          />
        </picture>
      </div>

      {isMobile && (
        <div
          className="absolute inset-0 z-[5]"
          style={{
            background: "linear-gradient(to top, rgba(14, 16, 18, 1) 0%, rgba(14, 16, 18, 0.8) 40%, rgba(14, 16, 18, 0) 60%)",
          }}
        />
      )}


      <motion.div
        className={`absolute z-10 ${
          isMobile
            ? "bottom-0 left-0 p-6"
            : isTablet
            ? "bottom-0 left-0"
            : "bottom-[10%] left-[10%]"
        }`}
        style={{
          width: isMobile ? "calc(100% - 48px)" : isTablet ? "auto" : "400px",
          maxWidth: isTablet ? "500px" : "none",
        }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        {isMobile ? (
          <div>
            <p className="font-manrope uppercase tracking-[0.1em] text-xs text-[#c22626] mb-2">
              CHEF'S SELECTION
            </p>
            <h2 className="font-dm-serif text-[#F2F2F2] mb-4" style={{ fontSize: "2.25rem" }}>
              THE IZUMI MORIAWASE
            </h2>
            <button className="border border-[#F2F2F2] bg-transparent text-[#F2F2F2] font-manrope font-medium py-3 px-6 rounded transition-colors hover:bg-[#F2F2F2] hover:text-[#0E1012]">
              Reserve This Dish
            </button>
          </div>
        ) : (
          <div
            className="backdrop-blur-[12px] p-6 md:p-8"
            style={{
              backgroundColor: "rgba(14, 16, 18, 0.7)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: isTablet ? "8px 0 0 0" : "8px",
            }}
          >
            <p className="font-manrope uppercase tracking-[0.1em] text-xs text-[#c22626] mb-3">
              CHEF'S SELECTION
            </p>
            <h2
              className="font-dm-serif text-[#F2F2F2] mb-4"
              style={{
                fontSize: isTablet ? "2.5rem" : "3rem",
              }}
            >
              THE IZUMI MORIAWASE
            </h2>
            <p
              className="font-manrope text-[#B0B3B8] mb-6"
              style={{
                fontSize: "1rem",
                lineHeight: "1.6",
                display: isTablet ? "-webkit-box" : "block",
                WebkitLineClamp: isTablet ? 2 : "none",
                WebkitBoxOrient: isTablet ? "vertical" : "horizontal",
                overflow: isTablet ? "hidden" : "visible",
              }}
            >
              A daily curation of the Atlantic and Pacific's finest catch. 24 pieces of precision. No two platters are identical.
            </p>
            <a
              href="#reservations"
              className="inline-flex items-center text-[#F2F2F2] font-manrope font-medium hover:text-[#c22626] transition-colors"
            >
              Reserve This Dish →
            </a>
          </div>
        )}
      </motion.div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.95;
          }
        }
      `}</style>
    </section>
  );
}
