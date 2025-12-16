"use client";

import { useState, useEffect } from "react";
import { ArrowSquareOut } from "phosphor-react";

export default function Footer() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const checkBreakpoint = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };
    checkBreakpoint();
    window.addEventListener("resize", checkBreakpoint);
    return () => {
      window.removeEventListener("resize", checkBreakpoint);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  if (isMobile) {
    return (
      <footer className="w-full bg-[#0E1012] relative overflow-x-hidden">
        <div className="w-full h-px bg-[#2A2E35]" />

        <div className="px-6" style={{ paddingTop: "24px", paddingBottom: "24px" }}>
          <div className="mb-12">
            <div className="flex flex-col gap-4">
              <p className="font-manrope font-bold uppercase text-[#F2F2F2] text-sm">JOIN THE LIST.</p>
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="flex-1 bg-[#16181C] text-[#F2F2F2] placeholder:text-[#8A939E] font-manrope text-sm outline-none border-none px-4 py-3 rounded"
                />
                <button
                  type="submit"
                  className="bg-[#16181C] text-[#F2F2F2] font-manrope font-bold text-sm px-6 py-3 rounded hover:bg-[#1a1c20] transition-colors"
                >
                  SUBSCRIBE
                </button>
              </form>
            </div>
          </div>

          <div className="flex flex-col items-center gap-8 mb-12">
            <div className="text-center">
              <p className="font-manrope uppercase text-xs text-[#8A939E] mb-4">VISIT</p>
              <div className="font-manrope text-sm text-[#B0B3B8] leading-relaxed">
                <p>Strada Lipscani 40</p>
                <p>Craiova, Romania</p>
                <p className="mt-2">+40 774 436 083</p>
              </div>
            </div>

            <div className="text-center">
              <p className="font-manrope uppercase text-xs text-[#8A939E] mb-4">CONNECT</p>
              <div className="flex items-center justify-center gap-6">
                <a href="#" className="text-[#B0B3B8] hover:text-[#F2F2F2] transition-colors text-lg flex items-center gap-1">
                  Instagram <ArrowSquareOut size={16} weight="regular" />
                </a>
                <a href="#" className="text-[#B0B3B8] hover:text-[#F2F2F2] transition-colors text-lg flex items-center gap-1">
                  Facebook <ArrowSquareOut size={16} weight="regular" />
                </a>
              </div>
            </div>

            <div className="text-center">
              <p className="font-manrope uppercase text-xs text-[#8A939E] mb-4">EXPLORE</p>
              <div className="font-manrope text-sm text-[#B0B3B8] space-y-2">
                <a href="#" className="block hover:text-[#F2F2F2] transition-colors">Menu</a>
                <a href="#" className="block hover:text-[#F2F2F2] transition-colors">Book</a>
                <a href="#" className="block hover:text-[#F2F2F2] transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden" style={{ height: "40vh", width: "100%" }}>
          <div
            className="absolute flex items-end justify-center"
            style={{
              bottom: "-10%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "120vw",
              maxWidth: "none",
            }}
          >
            <h1
              className="font-dm-serif text-[#111315] select-none"
              style={{
                fontSize: "clamp(60vw, 120vw, 800px)",
                lineHeight: "0.9",
                letterSpacing: "-0.02em",
                whiteSpace: "nowrap",
              }}
            >
              IZUMI
            </h1>
          </div>
        </div>

        <div className="text-center pb-6">
          <p className="font-manrope text-[#8A939E]" style={{ fontSize: "10px" }}>
            © 2025 Izumi. Crafted by{" "}
            <a href="https://monk.haus" target="_blank" rel="noopener noreferrer" className="hover:text-[#F2F2F2] transition-colors">
              monk
            </a>
            .
          </p>
        </div>
      </footer>
    );
  }

  if (isTablet) {
    return (
      <footer className="w-full bg-[#0E1012] relative overflow-x-hidden">
        <div className="w-full h-px bg-[#2A2E35]" />

        <div className="px-12 py-12">
          <div className="mb-12">
            <div className="flex flex-col gap-4">
              <p className="font-manrope font-bold uppercase text-[#F2F2F2] text-sm">JOIN THE LIST.</p>
              <form onSubmit={handleSubmit} className="flex items-center gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="flex-1 bg-transparent text-[#F2F2F2] placeholder:text-[#8A939E] font-manrope text-sm outline-none border-none border-b border-transparent pb-1 focus:border-[#c22626] transition-colors"
                />
                <button
                  type="submit"
                  className="text-[#F2F2F2] font-manrope text-lg hover:text-[#c22626] transition-colors"
                >
                  →
                </button>
              </form>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 mb-12">
            <div>
              <p className="font-manrope uppercase text-xs text-[#8A939E] mb-4">VISIT</p>
              <div className="font-manrope text-sm text-[#B0B3B8] leading-relaxed">
                <p>Strada Lipscani 40</p>
                <p>Craiova, Romania</p>
                <p className="mt-2">+40 774 436 083</p>
              </div>
            </div>

            <div>
              <p className="font-manrope uppercase text-xs text-[#8A939E] mb-4">CONNECT</p>
              <div className="font-manrope text-sm text-[#B0B3B8] leading-relaxed space-y-2">
                <a href="#" className="block hover:text-[#F2F2F2] transition-colors flex items-center gap-1">
                  Instagram <ArrowSquareOut size={14} weight="regular" />
                </a>
                <a href="#" className="block hover:text-[#F2F2F2] transition-colors flex items-center gap-1">
                  Facebook <ArrowSquareOut size={14} weight="regular" />
                </a>
              </div>
            </div>

            <div>
              <p className="font-manrope uppercase text-xs text-[#8A939E] mb-4">EXPLORE</p>
              <div className="font-manrope text-sm text-[#B0B3B8]" style={{ lineHeight: "1.5" }}>
                <a href="#" className="block hover:text-[#F2F2F2] transition-colors">Menu</a>
                <a href="#" className="block hover:text-[#F2F2F2] transition-colors">Omakase</a>
                <a href="#" className="block hover:text-[#F2F2F2] transition-colors">Philosophy</a>
                <a href="#" className="block hover:text-[#F2F2F2] transition-colors">Careers</a>
              </div>
            </div>

            <div>
              <p className="font-manrope uppercase text-xs text-[#8A939E] mb-4">LEGAL</p>
              <div className="font-manrope text-xs text-[#8A939E] space-y-1">
                <a href="#" className="block hover:text-[#B0B3B8] transition-colors">Privacy Policy</a>
                <a href="#" className="block hover:text-[#B0B3B8] transition-colors">ANPC</a>
              </div>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden" style={{ height: "40vh", zIndex: 0 }}>
          <div
            className="absolute inset-0 flex items-end justify-center"
            style={{
              bottom: "-10%",
            }}
          >
            <h1
              className="font-dm-serif text-[#16181C] select-none"
              style={{
                fontSize: "clamp(30vw, 60vw, 600px)",
                lineHeight: "0.9",
                letterSpacing: "-0.02em",
              }}
            >
              IZUMI
            </h1>
          </div>
        </div>

        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-[#16181C] border border-[#2A2E35] rounded-full flex items-center justify-center hover:bg-[#1a1c20] hover:border-[#c22626] transition-colors z-10"
          aria-label="Scroll to top"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[#F2F2F2]"
          >
            <path
              d="M10 5L5 15L15 15Z"
              fill="currentColor"
            />
          </svg>
        </button>

        <div className="relative z-1 text-center pb-6">
          <p className="font-manrope text-[#8A939E]" style={{ fontSize: "10px" }}>
            © 2025 Izumi. Crafted by{" "}
            <a href="https://monk.haus" target="_blank" rel="noopener noreferrer" className="hover:text-[#F2F2F2] transition-colors">
              monk
            </a>
            .
          </p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="w-full bg-[#0E1012] relative overflow-x-hidden">
      <div className="w-full h-px bg-[#2A2E35]" />

      <div className="px-20 py-12 relative z-1">
        <div className="mb-20">
          <div className="flex items-end justify-between gap-8">
            <div style={{ width: "30%" }}>
              <p className="font-manrope font-bold uppercase text-[#F2F2F2] text-sm">JOIN THE LIST.</p>
            </div>
            <div style={{ width: "70%" }}>
              <form onSubmit={handleSubmit} className="flex items-center gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="flex-1 bg-transparent text-[#F2F2F2] placeholder:text-[#8A939E] font-manrope text-sm outline-none border-none border-b border-transparent pb-1 focus:border-[#c22626] transition-colors"
                />
                <button
                  type="submit"
                  className="text-[#F2F2F2] font-manrope text-lg hover:text-[#c22626] transition-colors"
                >
                  →
                </button>
              </form>
            </div>
          </div>
          <div className="w-full h-px bg-[#2A2E35] mt-6" />
        </div>

        <div className="grid grid-cols-4 mb-20" style={{ gap: "40px" }}>
          <div>
            <p className="font-manrope uppercase text-xs text-[#8A939E] mb-4">VISIT</p>
            <div className="font-manrope text-sm text-[#B0B3B8] leading-relaxed">
              <p>Strada Lipscani 40</p>
              <p>Craiova, Romania</p>
              <p className="mt-2">+40 774 436 083</p>
            </div>
          </div>

          <div>
            <p className="font-manrope uppercase text-xs text-[#8A939E] mb-4">EXPLORE</p>
            <div className="font-manrope text-sm text-[#B0B3B8]" style={{ lineHeight: "1.5" }}>
              <a href="#" className="block hover:text-[#F2F2F2] transition-colors">Menu</a>
              <a href="#" className="block hover:text-[#F2F2F2] transition-colors">Omakase</a>
              <a href="#" className="block hover:text-[#F2F2F2] transition-colors">Philosophy</a>
              <a href="#" className="block hover:text-[#F2F2F2] transition-colors">Careers</a>
            </div>
          </div>

          <div>
            <p className="font-manrope uppercase text-xs text-[#8A939E] mb-4">CONNECT</p>
            <div className="font-manrope text-sm text-[#B0B3B8] leading-relaxed space-y-2 mb-6">
              <a href="#" className="block hover:text-[#F2F2F2] transition-colors flex items-center gap-1">
                Instagram <ArrowSquareOut size={14} weight="regular" />
              </a>
              <a href="#" className="block hover:text-[#F2F2F2] transition-colors flex items-center gap-1">
                Facebook <ArrowSquareOut size={14} weight="regular" />
              </a>
            </div>
            <div className="font-manrope text-xs text-[#8A939E] space-y-1">
              <a href="#" className="block hover:text-[#B0B3B8] transition-colors">Privacy Policy</a>
              <a href="#" className="block hover:text-[#B0B3B8] transition-colors">ANPC</a>
            </div>
          </div>

          <div>
            <button
              onClick={scrollToTop}
              className="flex flex-col items-center group cursor-pointer"
            >
              <span className="font-manrope uppercase text-xs text-[#8A939E] mb-2 group-hover:text-[#F2F2F2] transition-colors">
                SCROLL UP
              </span>
              <div className="w-px h-24 bg-[#2A2E35] group-hover:bg-[#c22626] transition-colors" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden" style={{ height: "40vh", zIndex: 0 }}>
        <div
          className="absolute inset-0 flex items-end justify-center"
          style={{
            bottom: "-10%",
          }}
        >
          <h1
            className="font-dm-serif text-[#16181C] select-none"
            style={{
              fontSize: "clamp(400px, 35vw, 600px)",
              lineHeight: "0.9",
              letterSpacing: "-0.02em",
            }}
          >
            IZUMI
          </h1>
        </div>
      </div>

      <div className="relative z-1 text-center pb-6">
        <p className="font-manrope text-[#8A939E]" style={{ fontSize: "10px" }}>
          © 2025 Izumi. Crafted by{" "}
          <a href="https://monk.haus" target="_blank" rel="noopener noreferrer" className="hover:text-[#F2F2F2] transition-colors">
            monk
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
