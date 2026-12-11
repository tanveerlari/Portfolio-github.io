import Image from '../../next-image-shim.jsx';
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const heroImages = [
  { src: "/dashboard-mockup.svg", alt: "Kaizennic CRM — Dashboard" },
  { src: "/all-leads-mockup.svg", alt: "Kaizennic CRM — All Leads" },
  { src: "/dashboard2.png", alt: "Kaizennic CRM — Overview" },
];

export function HeroImageSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroImages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-(--ring) bg-white shadow-xl">
      <div className="relative aspect-[16/10] w-full">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={index}
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: "0%", opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={heroImages[index].src}
              alt={heroImages[index].alt}
              fill
              className="object-cover object-top"
              priority={index === 0}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* dots indicator */}
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-(--accent)" : "w-1.5 bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}