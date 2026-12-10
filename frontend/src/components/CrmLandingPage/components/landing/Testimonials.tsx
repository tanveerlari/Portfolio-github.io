"use client";

import {
  Quote,
  Star,
  ChevronLeft,
  ChevronRight,
  BadgeCheck,
} from "lucide-react";
import {
  motion,
  useInView,
  AnimatePresence,
  useAnimationControls,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import StackWrapper from "./StackWrapper";

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);

  const inView = useInView(ref, {
    once: true,
    margin: "-80px",
  });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

const testimonials = [
  {
    quote:
      "Kaizennic built a clean and elegant website that truly represents our brand. It helped improve our online presence and made it easier for customers to trust our work.",
    name: "Ayesha Jewellers",
    role: "Retail & Jewellery",
    initials: "AJ",
  },
  {
    quote:
      "Their professional services significantly boosted our online visibility and customer reach while helping us build a trustworthy and reliable brand image.",
    name: "Caviure",
    role: "Fragrance & Lifestyle",
    initials: "CV",
  },
  {
    quote:
      "Kaizennic have made my life much easier. My costs have been reduced with maximum results. They built a CRM with my own requirements and are always ready to help 24x7.",
    name: "Tasavvur Recruitment",
    role: "Recruitment Agency",
    initials: "TR",
  },
  {
    quote:
      "The team understood exactly what we needed and delivered a system that our staff actually enjoys using. Onboarding was smooth and support has been excellent.",
    name: "Dreamy Tours",
    role: "Travel & Tourism",
    initials: "DT",
  },
  {
    quote:
      "From the first call to final delivery, everything felt professional. Our lead follow-ups improved almost overnight after switching to their CRM.",
    name: "Zamir Consultancy",
    role: "Consulting",
    initials: "ZC",
  },
];

function AnimatedStars({ active }: { active: boolean }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{
            opacity: 0,
            scale: 0,
            rotate: -30,
          }}
          animate={
            active
              ? {
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                }
              : {
                  opacity: 0,
                  scale: 0,
                  rotate: -30,
                }
          }
          transition={{
            duration: 0.35,
            delay: 0.15 + i * 0.07,
            ease: [0.34, 1.56, 0.64, 1],
          }}
        >
          <Star
            className="h-4 w-4 text-amber-400"
            fill="currentColor"
          />
        </motion.div>
      ))}
    </div>
  );
}

function SpotlightTestimonial() {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setIndex(
        (prev) => (prev + 1) % testimonials.length
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [autoPlay]);

  const goTo = (i: number) => {
    setIndex(i);
    setAutoPlay(false);
  };

  const current = testimonials[index];

  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="pointer-events-none absolute -inset-x-10 -inset-y-6 rounded-[40px] bg-gradient-to-br from-blue-100/60 via-transparent to-blue-50/60 blur-2xl" />

      <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 shadow-[0_20px_60px_rgba(37,99,235,0.12)] sm:p-12">
        <Quote
          className="absolute -right-2 -top-2 h-28 w-28 text-blue-50"
          fill="currentColor"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              x: 24,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: -24,
            }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            <AnimatedStars active={true} />

            <p className="mt-5 text-lg font-medium leading-relaxed text-slate-800 sm:text-xl">
              "{current.quote}"
            </p>

            <div className="mt-7 flex items-center justify-center gap-4">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-blue-400 text-sm font-bold text-white shadow-lg shadow-blue-200">
                {current.initials}

                <div className="absolute inset-0 rounded-full ring-2 ring-blue-100 ring-offset-2" />
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-slate-900">
                    {current.name}
                  </span>

                  <BadgeCheck
                    className="h-4 w-4 text-blue-500"
                    fill="#dbeafe"
                  />
                </div>

                <span className="text-xs text-slate-500">
                  {current.role}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="relative mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className="group py-1"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-7 bg-gradient-to-r from-blue-600 to-blue-400"
                      : "w-1.5 bg-slate-200 group-hover:bg-slate-300"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() =>
                goTo(
                  (index - 1 + testimonials.length) %
                    testimonials.length
                )
              }
              aria-label="Previous testimonial"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-colors hover:border-blue-200 hover:text-blue-600"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              onClick={() =>
                goTo(
                  (index + 1) % testimonials.length
                )
              }
              aria-label="Next testimonial"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-colors hover:border-blue-200 hover:text-blue-600"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrustStrip() {
  const loop = [...testimonials, ...testimonials];
  const controls = useAnimationControls();

  const startMarquee = () => {
    controls.start({
      x: ["0%", "-50%"],
      transition: {
        duration: 24,
        ease: "linear",
        repeat: Infinity,
      },
    });
  };

  useEffect(() => {
    startMarquee();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className="relative mt-10 overflow-hidden"
      onMouseEnter={() => controls.stop()}
      onMouseLeave={startMarquee}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />

      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />

      <motion.div
        className="flex w-max gap-3"
        animate={controls}
      >
        {loop.map((t, i) => (
          <div
            key={i}
            className="flex shrink-0 items-center gap-2 rounded-full border border-slate-100 bg-slate-50 px-4 py-2"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-blue-400 text-[9px] font-bold text-white">
              {t.initials}
            </div>

            <span className="whitespace-nowrap text-xs font-semibold text-slate-600">
              {t.name}
            </span>

            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star
                  key={s}
                  className="h-2.5 w-2.5 text-amber-400"
                  fill="currentColor"
                />
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <StackWrapper
      id="testimonials"
      className="bg-white pt-8 pb-8 md:pt-10 md:pb-10"
    >
      {/* Heading */}

      <FadeUp className="mx-auto mb-10 max-w-3xl text-center">
        <motion.div
          className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 shadow-lg shadow-blue-200"
          initial={{
            rotate: -15,
            scale: 0.7,
            opacity: 0,
          }}
          whileInView={{
            rotate: 0,
            scale: 1,
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{
            rotate: 8,
            scale: 1.1,
          }}
        >
          <Quote
            className="h-4 w-4 text-white"
            fill="currentColor"
          />
        </motion.div>

        <div className="mb-3 flex items-center justify-center gap-1.5">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-3.5 w-3.5 text-amber-400"
                fill="currentColor"
              />
            ))}
          </div>

          <span className="text-xs font-semibold text-slate-500">
            5.0 average from real clients
          </span>
        </div>

        <h2 className="text-2xl font-extrabold leading-tight text-slate-900 md:text-4xl">
          Loved by Teams Who
          <br />
          <span className="text-slate-900">
            Switched and Never Looked Back
          </span>
        </h2>

        <p className="mt-3 text-sm text-slate-500 md:text-base">
          Real businesses, real results — here's what they
          have to say about working with us
        </p>
      </FadeUp>

      <FadeUp delay={0.1}>
        <SpotlightTestimonial />
      </FadeUp>

      <FadeUp delay={0.2}>
        <TrustStrip />
      </FadeUp>
    </StackWrapper>
  );
}