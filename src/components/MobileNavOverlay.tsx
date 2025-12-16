"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

interface MobileNavOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const mobileNavItems = [
  { label: "HOME", href: "/" },
  { label: "MENU", href: "/menu" },
  { label: "PHILOSOPHY", href: "/philosophy" },
  { label: "GALLERY", href: "/gallery" },
  { label: "CONTACT", href: "/contact" },
];

export default function MobileNavOverlay({ isOpen, onClose }: MobileNavOverlayProps) {
  const pathname = usePathname();
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setVisibleItems([]);
      mobileNavItems.forEach((_, index) => {
        setTimeout(() => {
          setVisibleItems((prev) => [...prev, index]);
        }, index * 50);
      });
    } else {
      document.body.style.overflow = "";
      setVisibleItems([]);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black z-50 transition-opacity duration-300"
        style={{ opacity: isOpen ? 1 : 0 }}
        onClick={onClose}
      />
      <div className="fixed inset-0 z-50 flex flex-col">
        <div className="absolute top-6 right-6 z-10">
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-[#F2F2F2] hover:text-[#c22626] transition-colors"
            aria-label="Close menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center">
          <nav className="flex flex-col items-center gap-8">
            {mobileNavItems.map((item, index) => {
              const isVisible = visibleItems.includes(index);
              const isActive = pathname === item.href || 
                (item.href === "/menu" && pathname?.startsWith("/menu"));
              
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="font-dm-serif text-[42px] text-[#F2F2F2] transition-all duration-300"
                  style={{
                    transform: isVisible ? "translateY(0)" : "translateY(20px)",
                    opacity: isVisible ? 1 : 0,
                    color: isActive ? "#c22626" : "#F2F2F2",
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
        <footer className="pb-8 text-center">
          <p className="text-[#8A939E] font-manrope text-sm mb-2">
            Strada Lipscani 40, Craiova 200731
          </p>
          <a
            href="tel:0774436083"
            className="text-[#8A939E] font-manrope text-sm hover:text-[#F2F2F2] transition-colors"
          >
            Call Us
          </a>
        </footer>
      </div>
    </>
  );
}

