"use client";

import { useState } from "react";

interface OrderPopoverProps {
  onClose: () => void;
}

const orderOptions = [
  {
    label: "Via Bolt Food",
    href: "#",
    logoColor: "#00D9A5",
    logoSvg: (
      <svg width="80" height="24" viewBox="0 0 80 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 6L4 12L8 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M72 6L76 12L72 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="40" cy="12" r="5" fill="currentColor"/>
      </svg>
    ),
  },
  {
    label: "Via Glovo",
    href: "#",
    logoColor: "#F8A01F",
    logoSvg: (
      <svg width="80" height="24" viewBox="0 0 80 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 8L20 4L20 20L12 16L12 8Z" fill="currentColor"/>
        <path d="M24 4L32 12L24 20L24 4Z" fill="currentColor"/>
        <path d="M36 4L44 12L36 20L36 4Z" fill="currentColor"/>
        <circle cx="56" cy="12" r="6" fill="currentColor"/>
      </svg>
    ),
  },
];

export default function OrderPopover({ onClose }: OrderPopoverProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      data-order-popover
      className="absolute top-full right-0 mt-2 w-64 bg-[#1a1a1a] rounded-lg shadow-xl overflow-hidden border border-white/[0.1]"
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {orderOptions.map((option, index) => (
        <a
          key={index}
          href={option.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center justify-center h-16 px-6 transition-all duration-200 ${
            hoveredIndex === index
              ? "bg-[#2a2a2a]"
              : "bg-transparent"
          }`}
          onMouseEnter={() => setHoveredIndex(index)}
          onClick={onClose}
        >
          <div
            className="transition-colors duration-200"
            style={{
              color: hoveredIndex === index ? option.logoColor : "#ffffff",
            }}
          >
            {option.logoSvg}
          </div>
        </a>
      ))}
    </div>
  );
}

