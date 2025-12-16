"use client";

import { useEffect } from "react";

interface MobileOrderSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileOrderSheet({ isOpen, onClose }: MobileOrderSheetProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleButtonClick = (platform: string) => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(10);
    }
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity duration-300"
        onClick={onClose}
        style={{ opacity: isOpen ? 1 : 0 }}
      />
      <div
        className="fixed bottom-0 left-0 right-0 bg-[#0E1012] rounded-t-3xl z-50 transition-transform duration-300 ease-out"
        style={{
          height: "30vh",
          transform: isOpen ? "translateY(0)" : "translateY(100%)",
        }}
      >
        <div className="flex flex-col h-full">
          <div className="flex-1 flex flex-col justify-center px-6 gap-4">
            <button
              onClick={() => handleButtonClick("bolt")}
              className="w-full h-14 bg-[#2a2a2a] rounded-lg flex items-center justify-center text-white font-manrope font-bold text-lg transition-colors hover:bg-[#3a3a3a]"
            >
              Bolt Food
            </button>
            <button
              onClick={() => handleButtonClick("glovo")}
              className="w-full h-14 bg-[#2a2a2a] rounded-lg flex items-center justify-center text-white font-manrope font-bold text-lg transition-colors hover:bg-[#3a3a3a]"
            >
              Glovo
            </button>
          </div>
          <button
            onClick={onClose}
            className="h-12 text-[#8A939E] font-manrope text-sm mb-4"
          >
            Close
          </button>
        </div>
      </div>
    </>
  );
}

