"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import OrderPopover from "./OrderPopover";
import MobileOrderSheet from "./MobileOrderSheet";
import MobileNavOverlay from "./MobileNavOverlay";
import StaggeredMenuIcon from "./StaggeredMenuIcon";

const navItems = [
  { label: "HOME", href: "/" },
  { label: "THE MENU", href: "/menu" },
  { label: "OUR PHILOSOPHY", href: "/philosophy" },
  { label: "CONTACT", href: "/contact" },
];

export default function GlobalNavigation() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isOrderPopoverOpen, setIsOrderPopoverOpen] = useState(false);
  const [isMobileOrderSheetOpen, setIsMobileOrderSheetOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const orderButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        orderButtonRef.current &&
        !orderButtonRef.current.contains(event.target as Node) &&
        !(event.target as Element).closest('[data-order-popover]')
      ) {
        setIsOrderPopoverOpen(false);
      }
    };

    if (isOrderPopoverOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOrderPopoverOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-[64px] lg:h-[90px]">
        <div className="relative h-full w-full bg-[#0E1012]/[0.85] backdrop-blur-[40px] border-b border-white/[0.05]">
          <div className="hidden lg:flex items-center justify-between h-full px-[72px]">
            <div className="flex items-center">
              <a href="/">
                <Image
                  src="/assets/images/logo.png"
                  alt="Izumi Japanese Cuisine"
                  width={120}
                  height={60}
                  className="h-auto"
                  priority
                />
              </a>
            </div>

            <nav className="flex items-center gap-8">
              {navItems.map((item, index) => (
                <div key={item.href} className="flex items-center">
                  <a
                    href={item.href}
                    className="relative font-manrope font-medium text-sm uppercase tracking-[0.08em] text-[#F2F2F2] transition-all duration-0"
                    onMouseEnter={() => setHoveredItem(item.href)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    {item.label}
                    <span 
                      className={`absolute left-1/2 -translate-x-1/2 top-full mt-1.5 rounded-full bg-[#c22626] block transition-opacity duration-150 ${hoveredItem === item.href ? 'opacity-100' : 'opacity-0'}`}
                      style={{ width: '4px', height: '4px' }}
                    />
                  </a>
                  {index < navItems.length - 1 && (
                    <span className="mx-4 text-[#F2F2F2]/30">·</span>
                  )}
                </div>
              ))}
            </nav>

            <div className="relative">
              <button
                ref={orderButtonRef}
                onClick={() => setIsOrderPopoverOpen(!isOrderPopoverOpen)}
                className="px-6 py-2 rounded-full border border-solid border-[#c22626] bg-transparent font-manrope font-bold text-sm text-[#F2F2F2] uppercase tracking-wide transition-colors hover:bg-[#c22626]/10"
              >
                ORDER ONLINE
              </button>
              {isOrderPopoverOpen && (
                <OrderPopover onClose={() => setIsOrderPopoverOpen(false)} />
              )}
            </div>
          </div>

          <div className="lg:hidden flex items-center justify-between h-full pl-6 pr-6">
            <div className="flex items-center">
              <a href="/">
                <Image
                  src="/assets/images/logo.png"
                  alt="Izumi Japanese Cuisine"
                  width={96}
                  height={48}
                  className="h-auto"
                  style={{ transform: 'scale(0.8)', transformOrigin: 'left center' }}
                  priority
                />
              </a>
            </div>

            <div className="flex items-center" style={{ gap: '24px' }}>
              <button
                onClick={() => setIsMobileOrderSheetOpen(true)}
                className="text-[#c22626] font-manrope font-bold text-sm"
              >
                ORDER
              </button>
              <StaggeredMenuIcon
                isOpen={isMobileNavOpen}
                onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
              />
            </div>
          </div>
        </div>
      </header>

      <MobileOrderSheet
        isOpen={isMobileOrderSheetOpen}
        onClose={() => setIsMobileOrderSheetOpen(false)}
      />

      <MobileNavOverlay
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
      />
    </>
  );
}

