"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MenuCategory {
  id: string;
  name: string;
  itemCount: string;
  image: string;
  items: Array<{
    name: string;
    price: string;
    description: string;
  }>;
}

const categories: MenuCategory[] = [
  {
    id: "nigiri-sashimi",
    name: "NIGIRI & SASHIMI",
    itemCount: "12 SELECTIONS",
    image: "/assets/images/nigiri.jpg",
    items: [
      { name: "Salmon Nigiri", price: "$8", description: "Fresh Atlantic salmon" },
      { name: "Tuna Sashimi", price: "$12", description: "Premium bluefin tuna" },
    ],
  },
  {
    id: "maki-rolls",
    name: "MAKI & ROLLS",
    itemCount: "15 SELECTIONS",
    image: "/assets/images/maki.jpg",
    items: [
      { name: "California Roll", price: "$10", description: "Crab, avocado, cucumber" },
      { name: "Dragon Roll", price: "$14", description: "Eel, avocado, eel sauce" },
    ],
  },
  {
    id: "warm-dishes",
    name: "WARM DISHES",
    itemCount: "10 SELECTIONS",
    image: "/assets/images/tempura.jpg",
    items: [
      { name: "Tempura Shrimp", price: "$16", description: "Lightly battered, crispy" },
      { name: "Chicken Katsu", price: "$18", description: "Breaded and fried" },
    ],
  },
  {
    id: "robata-grill",
    name: "ROBATA GRILL",
    itemCount: "8 SELECTIONS",
    image: "/assets/images/robata.jpg",
    items: [
      { name: "Beef Skewers", price: "$22", description: "Premium wagyu" },
      { name: "Pork Belly", price: "$20", description: "Slow-grilled" },
    ],
  },
  {
    id: "ramen-soups",
    name: "RAMEN & SOUPS",
    itemCount: "6 SELECTIONS",
    image: "/assets/images/ramen.jpg",
    items: [
      { name: "Tonkotsu Ramen", price: "$16", description: "Rich pork broth" },
      { name: "Miso Soup", price: "$6", description: "Traditional miso" },
    ],
  },
  {
    id: "sake-desserts",
    name: "SAKE & DESSERTS",
    itemCount: "9 SELECTIONS",
    image: "/assets/images/sake.jpg",
    items: [
      { name: "Premium Sake", price: "$25", description: "Junmai Daiginjo" },
      { name: "Mochi Ice Cream", price: "$8", description: "Green tea, red bean" },
    ],
  },
];

export default function MenuPreview() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [tappedCard, setTappedCard] = useState<string | null>(null);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const checkBreakpoint = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1200);
    };
    checkBreakpoint();
    window.addEventListener("resize", checkBreakpoint);
    return () => window.removeEventListener("resize", checkBreakpoint);
  }, []);

  useEffect(() => {
    if (hoveredCard && !isMobile && !isTablet) {
      const handleMouseMove = (e: MouseEvent) => {
        setCursorPos({ x: e.clientX, y: e.clientY });
      };
      window.addEventListener("mousemove", handleMouseMove);
      document.body.style.cursor = "none";
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        document.body.style.cursor = "";
      };
    } else {
      document.body.style.cursor = "";
    }
  }, [hoveredCard, isMobile, isTablet]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const imageUrl = entry.target.getAttribute("data-src");
            if (imageUrl) {
              setLoadedImages((prev) => new Set(prev).add(imageUrl));
            }
          }
        });
      },
      { rootMargin: "50px" }
    );

    categories.forEach((category) => {
      const card = cardRefs.current[category.id];
      if (card) {
        const imageElement = card.querySelector('[data-src]');
        if (imageElement) {
          observer.observe(imageElement);
        }
      }
    });

    return () => observer.disconnect();
  }, []);


  const handleCardClick = (category: MenuCategory) => {
    if (isTablet) {
      setTappedCard(category.id);
      setTimeout(() => {
        setSelectedCategory(category);
        setTappedCard(null);
        document.body.style.overflow = "hidden";
      }, 200);
    } else {
      setSelectedCategory(category);
      document.body.style.overflow = "hidden";
    }
  };

  const handleCloseDrawer = () => {
    setSelectedCategory(null);
    document.body.style.overflow = "";
  };

  return (
    <>
      {hoveredCard && !isMobile && !isTablet && (
        <motion.div
          className="fixed pointer-events-none z-50 flex items-center justify-center w-20 h-20 rounded-full bg-[#c22626] text-white font-manrope font-bold text-sm"
          style={{
            left: `${cursorPos.x - 40}px`,
            top: `${cursorPos.y - 40}px`,
            x: -40,
            y: -40,
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
        >
          VIEW
        </motion.div>
      )}

      <section className="w-full bg-[#0E1012] py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            className="grid"
            style={{
              gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
              gap: isMobile ? "16px" : "24px",
            }}
            layout
          >
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                ref={(el) => { cardRefs.current[category.id] = el; }}
                className="relative group"
                style={{
                  marginTop: !isMobile && !isTablet && (index % 3 === 1) ? "80px" : "0",
                }}
                layout
              >
                <motion.div
                  className="relative border border-[#2A2E35] flex flex-col items-center justify-center transition-all duration-300 overflow-hidden cursor-pointer"
                  style={{
                    height: isMobile ? "200px" : isTablet ? "100%" : "500px",
                    aspectRatio: isTablet ? "1 / 1" : undefined,
                    width: "100%",
                    backgroundColor: "#16181C",
                    cursor: hoveredCard === category.id && !isMobile && !isTablet ? "none" : "pointer",
                  }}
                  onMouseEnter={() => !isMobile && !isTablet && setHoveredCard(category.id)}
                  onMouseLeave={() => !isMobile && !isTablet && setHoveredCard(null)}
                  onClick={() => handleCardClick(category)}
                  animate={{
                    scale: hoveredCard === category.id && !isMobile && !isTablet ? 1.05 : 1,
                  }}
                  whileTap={isTablet ? { scale: 0.98 } : {}}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-opacity duration-300"
                    data-src={category.image}
                    style={{
                      backgroundImage: loadedImages.has(category.image) ? `url(${category.image})` : "none",
                      opacity: hoveredCard === category.id || isMobile || isTablet ? 1 : 0,
                      filter: "brightness(0.4)",
                    }}
                  />
                  <div
                    className="absolute inset-0 bg-[#16181C] transition-opacity duration-300"
                    style={{
                      opacity:
                        hoveredCard === category.id
                          ? 0
                          : isMobile
                          ? 0
                          : isTablet
                          ? tappedCard === category.id
                            ? 0.2
                            : 0.85
                          : 1,
                    }}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-black to-transparent opacity-60"
                    style={{
                      display: isMobile ? "block" : "none",
                    }}
                  />
                  <motion.div
                    className="relative z-10 text-center transition-all duration-300"
                    style={{
                      transform:
                        hoveredCard === category.id && !isMobile && !isTablet
                          ? "translateY(-20px) scale(1.1)"
                          : "translateY(0) scale(1)",
                      position: isMobile ? "absolute" : "relative",
                      bottom: isMobile ? "16px" : "auto",
                      left: isMobile ? "16px" : "auto",
                      textAlign: isMobile ? "left" : "center",
                    }}
                  >
                    <h3
                      className="font-dm-serif text-[#F2F2F2] mb-2"
                      style={{
                        fontSize: isMobile ? "2rem" : "2.5rem",
                      }}
                    >
                      {category.name}
                    </h3>
                    {!isMobile && (
                      <p className="font-manrope text-[0.75rem] text-[#c22626]">
                        {category.itemCount}
                      </p>
                    )}
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedCategory && (
          <>
            {!isMobile && (
              <motion.div
                className="fixed inset-0 bg-black z-40"
                style={{
                  left: 0,
                  width: "55%",
                  backdropFilter: "blur(10px)",
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={handleCloseDrawer}
              />
            )}
            <motion.div
              className="fixed top-0 right-0 h-full bg-[#0E1012] z-50 shadow-2xl overflow-y-auto"
              style={{
                width: isMobile ? "100%" : isTablet ? "70%" : "45%",
              }}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              drag={isMobile ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (isMobile && info.offset.x > 100) {
                  handleCloseDrawer();
                }
              }}
            >
              {isMobile && (
                <div className="sticky top-0 bg-[#0E1012] border-b border-[#2A2E35] z-10 p-4 flex items-center">
                  <button
                    onClick={handleCloseDrawer}
                    className="mr-4 flex items-center text-[#F2F2F2] hover:text-[#c22626] transition-colors"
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
                      className="mr-2"
                    >
                      <line x1="19" y1="12" x2="5" y2="12" />
                      <polyline points="12 19 5 12 12 5" />
                    </svg>
                  </button>
                  <h2 className="font-dm-serif text-2xl text-[#F2F2F2]">
                    {selectedCategory.name}
                  </h2>
                </div>
              )}
              <div className="p-8 md:p-12">
                {!isMobile && (
                  <button
                    onClick={handleCloseDrawer}
                    className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-[#F2F2F2] hover:text-[#c22626] transition-colors"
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
                )}

                {!isMobile && (
                  <h2 className="font-dm-serif text-4xl md:text-5xl text-[#F2F2F2] mb-8">
                    {selectedCategory.name}
                  </h2>
                )}

                <div className="space-y-6">
                  {selectedCategory.items.map((item, index) => (
                    <div key={index} className="border-b border-[#2A2E35] pb-6">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-manrope font-medium text-lg text-[#F2F2F2]">
                          {item.name}
                        </h3>
                        <span className="font-manrope text-[#8A939E] ml-4">
                          {item.price}
                        </span>
                      </div>
                      <p className="font-manrope font-light text-sm text-[#8A939E]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
