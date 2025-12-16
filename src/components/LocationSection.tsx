"use client";

import { useState, useEffect } from "react";

export default function LocationSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkBreakpoint = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkBreakpoint();
    window.addEventListener("resize", checkBreakpoint);
    return () => {
      window.removeEventListener("resize", checkBreakpoint);
    };
  }, []);

  if (isMobile) {
    return (
      <section className="w-full bg-[#0E1012] py-16 px-6">
        <h2 className="font-dm-serif text-[#F2F2F2] mb-12" style={{ fontSize: "3rem", lineHeight: "1.2" }}>
          FIND US
        </h2>

        <div className="w-full mb-8">
          <img
            src="/assets/images/dining-room.jpg"
            alt="Dining room"
            className="w-full h-auto object-cover border border-[#2A2E35]"
          />
        </div>

        <div className="mb-8">
          <p className="font-manrope text-lg text-[#B0B3B8] mb-2">Strada Lipscani 40, Craiova 200731</p>
          <p className="font-manrope text-lg text-[#B0B3B8] mb-6">0774436083</p>

          <div className="mb-6">
            <p className="font-manrope uppercase text-xs tracking-wider text-[#c22626] mb-2">OPENING HOURS</p>
            <p className="font-manrope text-lg text-[#B0B3B8]">Tuesday — Sunday: 18:00 — Late</p>
          </div>
        </div>

        <div
          className="w-full h-[250px] relative cursor-pointer border border-[#2A2E35] mb-8"
          onClick={() => window.open("https://maps.app.goo.gl/ZnixwYqKqQfJAEdSA", "_blank")}
        >
          <img
            src="/assets/images/map.png"
            alt="Map"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-[#F2F2F2] flex items-center justify-center">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12H19M19 12L12 5M19 12L12 19"
                  stroke="#0E1012"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="w-full">
          <img
            src="/assets/images/glass-reflection.jpg"
            alt="Detail"
            className="w-full h-auto object-cover border border-[#2A2E35]"
          />
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-[#0E1012] py-24 px-20" style={{ minHeight: "90vh" }}>
      <div className="max-w-[1400px] mx-auto flex gap-12" style={{ height: "900px" }}>
        <div className="w-1/2 relative">
          <div className="absolute top-0 left-0" style={{ width: "70%" }}>
            <img
              src="/assets/images/dining-room.jpg"
              alt="Dining room"
              className="w-full h-auto object-cover border border-[#2A2E35]"
            />
          </div>
          <div
            className="absolute bottom-0 right-0"
            style={{
              width: "40%",
              transform: "translate(50px, 50px)",
            }}
          >
            <img
              src="/assets/images/glass-reflection.jpg"
              alt="Detail"
              className="w-full h-auto object-cover border border-[#2A2E35]"
            />
          </div>
        </div>

        <div className="w-1/2 flex flex-col justify-center pl-20">
          <div className="mb-12">
            <h2 className="font-dm-serif text-[#F2F2F2] mb-2" style={{ fontSize: "3.5rem", lineHeight: "1.2" }}>
              FIND US.
            </h2>
            <div className="h-0.5 bg-[#c22626]" style={{ width: "48px", marginTop: "4px" }} />
          </div>

          <div className="mb-8">
            <p className="font-manrope text-lg text-[#B0B3B8] mb-2">Strada Lipscani 40, Craiova 200731</p>
            <p className="font-manrope text-lg text-[#B0B3B8]">0774436083</p>
          </div>

          <div className="mb-8">
            <p className="font-manrope uppercase text-xs tracking-wider text-[#c22626] mb-2">OPENING HOURS</p>
            <p className="font-manrope text-lg text-[#B0B3B8]">Tuesday — Sunday: 18:00 — Late</p>
          </div>

          <div
            className="w-full h-[200px] relative cursor-pointer border border-[#2A2E35]"
            onClick={() => window.open("https://maps.app.goo.gl/ZnixwYqKqQfJAEdSA", "_blank")}
          >
            <img
              src="/assets/images/map.png"
              alt="Map"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-[#F2F2F2] flex items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 12H19M19 12L12 5M19 12L12 19"
                    stroke="#0E1012"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
