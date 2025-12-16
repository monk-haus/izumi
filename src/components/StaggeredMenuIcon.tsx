"use client";

interface StaggeredMenuIconProps {
  isOpen: boolean;
  onClick: () => void;
}

export default function StaggeredMenuIcon({ isOpen, onClick }: StaggeredMenuIconProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col justify-center items-end gap-1.5 w-6 h-6 relative"
      aria-label="Toggle menu"
    >
      <span
        className="absolute h-0.5 bg-[#F2F2F2] transition-all duration-300"
        style={{
          width: isOpen ? "20px" : "24px",
          top: isOpen ? "12px" : "6px",
          right: "0",
          transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
        }}
      />
      <span
        className="absolute h-0.5 bg-[#F2F2F2] transition-all duration-300"
        style={{
          width: isOpen ? "20px" : "16px",
          top: isOpen ? "12px" : "18px",
          right: "0",
          transform: isOpen ? "rotate(-45deg)" : "rotate(0deg)",
        }}
      />
    </button>
  );
}

