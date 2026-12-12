import { useState, useEffect } from "react";
import Image from '../../next-image-shim.jsx';
import logoImg from "../../../CmsFrontend/app/icon.png";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useContactModal } from "./ContactModalContext";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Products", href: "#products" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blogs", href: "#blogs" },
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { openModal } = useContactModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="
        fixed
        top-4
        left-0
        w-full
        z-50
        bg-transparent
      "
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="px-4">
        <motion.div
          animate={{
            backgroundColor: scrolled
              ? "rgba(255, 255, 255, 0.55)"
              : "rgba(255, 255, 255, 0.45)",

            backdropFilter: scrolled
              ? "blur(20px)"
              : "blur(14px)",

            boxShadow: scrolled
              ? "0 8px 32px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255,255,255,0.6)"
              : "0 4px 20px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255,255,255,0.7)",

            borderColor: scrolled
              ? "rgba(148, 163, 184, 0.25)"
              : "rgba(148, 163, 184, 0.18)",
          }}
          transition={{
            duration: 0.35,
            ease: "easeOut",
          }}
          className="
            w-full
            max-w-[620px]
            mx-auto
            rounded-2xl
            border
            px-5
            h-[52px]
            flex
            items-center
            justify-between
          "
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.45)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1px solid rgba(148, 163, 184, 0.18)",
            boxShadow:
              "0 4px 20px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255,255,255,0.7)",
          }}
        >
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 shrink-0"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 15,
              }}
            >
              <Image
                src={logoImg}
                alt="Kaizennic logo"
                width={28}
                height={28}
                className="w-7 h-7 object-contain"
              />
            </motion.div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex flex-1 items-center justify-center gap-5 text-[14px] text-slate-600">
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="
                  flex
                  items-center
                  gap-1
                  whitespace-nowrap
                  hover:text-slate-900
                  transition-colors
                  duration-200
                "
                initial={{
                  opacity: 0,
                  y: -6,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.35,
                  delay: 0.15 + i * 0.06,
                  ease: "easeOut",
                }}
                whileHover={{ y: -1 }}
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          {/* Desktop Right Side */}
          <motion.div
            className="
              hidden
              md:flex
              items-center
              shrink-0
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.4,
              delay: 0.4,
            }}
          >
            <motion.button
              type="button"
              onClick={openModal}
              className="
                inline-flex
                items-center
                justify-center
                min-w-[88px]
                h-[32px]
                px-4
                rounded-xl
                bg-gradient-to-b
                from-[#69a8ff]
                via-[#3183f7]
                to-[#1670ed]
                text-white
                text-[13px]
                font-semibold
                border
                border-white/40
                shadow-[0_3px_10px_rgba(37,99,235,0.35),inset_0_1px_1px_rgba(255,255,255,0.45)]
              "
              whileHover={{
                y: -2,
                boxShadow:
                  "0 6px 18px rgba(37,99,235,0.45),inset 0 1px 1px rgba(255,255,255,0.45)",
              }}
              whileTap={{
                y: 0,
                scale: 0.97,
              }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 20,
              }}
            >
              Get started
            </motion.button>
          </motion.div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <motion.button
              type="button"
              onClick={openModal}
              className="
                inline-flex
                items-center
                justify-center
                h-[30px]
                px-3.5
                rounded-xl
                bg-gradient-to-b
                from-[#69a8ff]
                via-[#3183f7]
                to-[#1670ed]
                text-white
                text-[11.5px]
                font-semibold
                whitespace-nowrap
                border
                border-white/40
                shadow-[0_2px_8px_rgba(37,99,235,0.3),inset_0_1px_1px_rgba(255,255,255,0.45)]
              "
              whileTap={{ scale: 0.96 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 20,
              }}
            >
              Get started
            </motion.button>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="
                w-8
                h-8
                flex
                items-center
                justify-center
                rounded-lg
                hover:bg-white/40
                transition-colors
              "
              aria-label="Toggle menu"
            >
              <AnimatePresence
                mode="wait"
                initial={false}
              >
                <motion.span
                  key={open ? "close" : "open"}
                  initial={{
                    rotate: -90,
                    opacity: 0,
                  }}
                  animate={{
                    rotate: 0,
                    opacity: 1,
                  }}
                  exit={{
                    rotate: 90,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.18,
                  }}
                >
                  {open ? (
                    <X className="w-5 h-5 text-slate-700" />
                  ) : (
                    <Menu className="w-5 h-5 text-slate-700" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </motion.div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
                y: -8,
              }}
              animate={{
                opacity: 1,
                height: "auto",
                y: 0,
              }}
              exit={{
                opacity: 0,
                height: 0,
                y: -8,
              }}
              transition={{
                duration: 0.35,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="
                md:hidden
                max-w-[620px]
                mx-auto
                mt-2
                rounded-2xl
                overflow-hidden
              "
              style={{
                backgroundColor:
                  "rgba(255, 255, 255, 0.60)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border:
                  "1px solid rgba(148, 163, 184, 0.22)",
                boxShadow:
                  "0 8px 32px rgba(15,23,42,0.10), inset 0 1px 0 rgba(255,255,255,0.65)",
              }}
            >
              <div className="p-5">
                <nav className="flex flex-col gap-1">
                  {NAV_LINKS.map((link, index) => (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      initial={{
                        opacity: 0,
                        y: -6,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: 0.25,
                        delay: index * 0.04,
                        ease: "easeOut",
                      }}
                      className="
                        flex
                        items-center
                        px-3
                        py-3
                        rounded-lg
                        text-base
                        text-slate-700
                        hover:bg-white/50
                        hover:text-blue-600
                        transition-colors
                      "
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: 0.25,
                    delay: 0.15,
                  }}
                  className="
                    mt-3
                    pt-3
                    border-t
                    border-slate-200/60
                    flex
                    flex-col
                    gap-2
                  "
                >
                  <button
                    type="button"
                    onClick={openModal}
                    className="
                      flex
                      items-center
                      justify-center
                      h-[42px]
                      rounded-xl
                      bg-gradient-to-b
                      from-[#69a8ff]
                      via-[#3183f7]
                      to-[#1670ed]
                      text-white
                      text-base
                      font-semibold
                      border
                      border-white/40
                      shadow-[0_4px_12px_rgba(37,99,235,0.35)]
                    "
                  >
                    Get started
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}