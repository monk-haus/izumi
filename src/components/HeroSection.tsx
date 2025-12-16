"use client";

import { useState, useEffect } from "react";

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [isTextVisible, setIsTextVisible] = useState(false);
  const [isSubtextVisible, setIsSubtextVisible] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    setTimeout(() => {
      setIsVideoLoaded(true);
    }, 300);

    setTimeout(() => {
      setIsTextVisible(true);
    }, 500);

    setTimeout(() => {
      setIsSubtextVisible(true);
    }, 800);
  }, []);

  return (
    <section className="relative w-full h-screen flex flex-col md:flex-col lg:flex-row overflow-hidden bg-[#0E1012] transition-all duration-500">
      <div className="w-full lg:w-[40%] h-[50%] md:h-[55%] lg:h-full bg-[#0E1012] flex items-center justify-center md:justify-start lg:justify-start relative z-30">
        <div className="w-full px-6 md:px-12 lg:px-[120px] py-12 md:py-16 lg:py-0 max-w-[80%] md:max-w-[80%] lg:max-w-none">
          <div
            className="space-y-0"
            style={{
              opacity: isTextVisible ? 1 : 0,
              transform: isTextVisible ? "translateY(0)" : "translateY(40px)",
              transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
            }}
          >
            <h1 className="font-dm-serif text-[#F2F2F2] leading-[1.1] md:leading-[1.0] lg:leading-[1.0] text-left">
              <div className="text-[3.5rem] md:text-[4.5rem] lg:text-[88px] transition-all duration-500">PRECISION.</div>
              <div className="text-[3.5rem] md:text-[4.5rem] lg:text-[88px] transition-all duration-500">PURITY.</div>
              <div className="text-[3.5rem] md:text-[4.5rem] lg:text-[88px] transition-all duration-500">IZUMI.</div>
            </h1>
          </div>

          <div
            style={{
              opacity: isSubtextVisible ? 1 : 0,
              transition: "opacity 0.6s ease-out 0.3s",
            }}
          >
            <p className="font-manrope font-light text-[0.95rem] md:text-[1rem] lg:text-[1.125rem] text-[#8A939E] mt-8 lg:mt-8 transition-all duration-500 opacity-[0.9] md:opacity-100" style={{ marginTop: '32px' }}>
              The authentic taste of Japan. Crafted in Craiova.
            </p>
          </div>

          <div className="absolute bottom-8 lg:bottom-12 left-6 md:left-12 lg:left-[120px] hidden lg:block">
            <div
              className="w-[1px] bg-[#8A939E]"
              style={{
                height: "60px",
                animation: "breathe 4s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </div>

      <div className="w-full lg:w-[60%] h-[50%] md:h-[45%] lg:h-full relative overflow-hidden transition-all duration-500">
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            opacity: isVideoLoaded ? 1 : 0,
          }}
        >
          <div className="absolute inset-0 bg-[#0E1012] z-10" style={{ opacity: 0.2 }} />
          <div
            className="absolute left-0 top-0 bottom-0 w-32 z-20 pointer-events-none hidden lg:block"
            style={{
              background: "linear-gradient(to right, rgba(14, 16, 18, 1), rgba(14, 16, 18, 0))",
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none hidden md:block lg:hidden"
            style={{
              height: "20%",
              background: "linear-gradient(to top, rgba(14, 16, 18, 1) 0%, rgba(14, 16, 18, 0.8) 50%, rgba(14, 16, 18, 0) 100%)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none md:hidden"
            style={{
              height: "40%",
              background: "linear-gradient(to top, rgba(14, 16, 18, 1) 0%, rgba(14, 16, 18, 0.95) 40%, rgba(14, 16, 18, 0.7) 70%, rgba(14, 16, 18, 0) 100%)",
            }}
          />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            style={{
              filter: "saturate(0.7)",
            }}
          >
            <source src="/assets/videos/hero-loop.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      <style jsx>{`
        @keyframes breathe {
          0%, 100% {
            transform: scaleY(1);
          }
          50% {
            transform: scaleY(1.3);
          }
        }
      `}</style>
    </section>
  );
}

