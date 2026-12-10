"use client";

import {
  Sparkles,
  Target,
  Users,
  Rocket,
  ArrowRight,
  TrendingUp,
  Zap,
  Award,
  Clock,
} from "lucide-react";
import { motion, useInView, animate, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import StackWrapper from "./StackWrapper";
import { useContactModal } from "./ContactModalContext";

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
  const inView = useInView(ref, { once: true, margin: "-80px" });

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

const metrics = [
  {
    icon: Users,
    label: "Businesses Served",
    base: 40,
    suffix: "+",
    live: true,
    progress: 78,
  },
  {
    icon: TrendingUp,
    label: "Avg. Revenue Increase",
    base: 29,
    suffix: "%",
    live: true,
    progress: 29,
  },
  {
    icon: Zap,
    label: "Lead Conversion Boost",
    base: 300,
    suffix: "%",
    live: true,
    progress: 100,
  },
  {
    icon: Clock,
    label: "Support Availability",
    base: 24,
    suffix: "x7",
    live: false,
    progress: 100,
  },
];

function ProgressRing({
  progress,
  size = 148,
  stroke = 10,
}: {
  progress: number;
  size?: number;
  stroke?: number;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#e2e8f0"
        strokeWidth={stroke}
      />

      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="url(#ringGradient)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{
          duration: 1.1,
          ease: [0.22, 1, 0.36, 1],
        }}
      />

      <defs>
        <linearGradient
          id="ringGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const pillars = [
  {
    icon: Target,
    title: "Built Around Your Workflow",
    description:
      "No generic templates. Every CRM, ERP, or CMS we build is shaped around how your team actually works.",
  },
  {
    icon: Rocket,
    title: "From Idea to Launch, Fast",
    description:
      "Most systems go live in 2-4 weeks — discovery, build, data import, and training, all handled end to end.",
  },
  {
    icon: Users,
    title: "Support That Doesn't Disappear",
    description:
      "We stay on after launch with AMC-based support, updates, and a team that actually answers when you call.",
  },
];

export default function About() {
  const { openModal } = useContactModal();

  const statsRef = useRef(null);

  const statsInView = useInView(statsRef, {
    once: true,
    margin: "-60px",
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [values, setValues] = useState(metrics.map(() => 0));
  const [pulseIndex, setPulseIndex] = useState<number | null>(null);
  const hasCounted = useRef(false);

  // Count-up only once when section comes into view
  useEffect(() => {
    if (!statsInView || hasCounted.current) return;

    hasCounted.current = true;

    metrics.forEach((metric, i) => {
      animate(0, metric.base, {
        duration: 1.3,
        delay: 0.15 + i * 0.08,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (v) => {
          setValues((prev) => {
            const next = [...prev];
            next[i] = Math.round(v);
            return next;
          });
        },
      });
    });
  }, [statsInView]);

  // Cycle hero every 3.5 seconds
  useEffect(() => {
    if (!statsInView) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % metrics.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [statsInView]);

  // Live ticking for live metrics
  useEffect(() => {
    if (!statsInView || !hasCounted.current) return;

    const intervals: ReturnType<typeof setInterval>[] = [];

    metrics.forEach((metric, i) => {
      if (!metric.live) return;

      const id = setInterval(() => {
        const drift =
          Math.random() > 0.55
            ? metric.base >= 100
              ? 2
              : 1
            : 0;

        if (drift === 0) return;

        setPulseIndex(i);

        setTimeout(() => setPulseIndex(null), 400);

        setValues((prev) => {
          const next = [...prev];
          next[i] = metric.base + drift;
          return next;
        });
      }, 3000 + Math.random() * 2000 + i * 400);

      intervals.push(id);
    });

    return () => intervals.forEach(clearInterval);
  }, [statsInView]);

  const active = metrics[activeIndex];

  const otherMetrics = metrics
    .map((m, i) => ({
      ...m,
      index: i,
    }))
    .filter((m) => m.index !== activeIndex);

  return (
    <StackWrapper
      id="about"
      className="bg-slate-50 pt-8 pb-8 md:pt-10 md:pb-10"
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        {/* Left */}
        <div>
          <FadeUp>
            <motion.div
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5"
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.4,
              }}
            >
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />

              <span className="text-xs font-semibold text-blue-600">
                Who We Are
              </span>
            </motion.div>

<h2 className="mx-auto text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
  <span className="block whitespace-nowrap">
    We Build Systems
  </span>

  <span className="block whitespace-nowrap">
    <span className="font-script text-4xl font-normal text-blue-600 sm:text-5xl">
      Businesses
    </span>{" "}
    Actually Trust
  </span>
</h2>
          </FadeUp>

          <FadeUp delay={0.1} className="mt-4">
            <p className="text-sm leading-relaxed text-slate-600 md:text-base">
              Kaizennic is an IT products and services company focused on
              helping businesses simplify and scale. We build CRM, ERP, and
              CMS systems that streamline workflows, improve management, and
              enhance productivity — combining custom development with
              scalable, reliable solutions so you get a strong foundation for
              growth, not just another piece of software.
            </p>
          </FadeUp>

          <FadeUp delay={0.18} className="mt-8">
            <button
              type="button"
              onClick={openModal}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition-all hover:shadow-xl hover:shadow-blue-300"
            >
              Book a Free Demo

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </FadeUp>
        </div>

        {/* Right */}
        <FadeUp delay={0.15}>
          <div
            ref={statsRef}
            className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/55 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.10)] backdrop-blur-2xl backdrop-saturate-150"
          >
            {/* Glass highlights */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/90" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-300/30 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-emerald-200/20 blur-3xl" />

            {/* Header */}
            <div className="relative mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-blue-600" />

                <span className="text-sm font-bold text-slate-800">
                  Live Business Impact
                </span>
              </div>

              <div className="flex items-center gap-1.5 rounded-full border border-emerald-200/60 bg-emerald-50/65 px-2.5 py-1 shadow-sm backdrop-blur-md">
                <motion.span
                  className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                  animate={{
                    opacity: [1, 0.3, 1],
                  }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                  }}
                />

                <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-600">
                  Live
                </span>
              </div>
            </div>

            {/* Hero Ring */}
            <div className="relative mb-6 flex flex-col items-center">
              <div className="relative flex h-[148px] w-[148px] items-center justify-center">
                <ProgressRing
                  progress={active.progress}
                  size={148}
                  stroke={10}
                />

                <div className="absolute inset-0 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeIndex}
                      initial={{
                        opacity: 0,
                        y: 10,
                        scale: 0.94,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        y: -10,
                        scale: 0.94,
                      }}
                      transition={{
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex w-[110px] flex-col items-center justify-center text-center"
                    >
                      <div className="relative flex w-full items-center justify-center">
                        <motion.span
                          animate={
                            pulseIndex === activeIndex
                              ? {
                                  scale: [1, 1.08, 1],
                                }
                              : {}
                          }
                          transition={{
                            duration: 0.35,
                          }}
                          className="block text-center text-3xl font-extrabold leading-none tracking-tight text-slate-900"
                        >
                          {values[activeIndex]}
                          {active.suffix}
                        </motion.span>

                        {active.live && (
                          <motion.span
                            animate={
                              pulseIndex === activeIndex
                                ? {
                                    opacity: [0, 1, 0],
                                    y: [5, -2, -9],
                                  }
                                : {
                                    opacity: 0,
                                  }
                            }
                            transition={{
                              duration: 0.5,
                            }}
                            className="absolute -right-1 top-0 text-sm font-bold text-emerald-500"
                          >
                            ▲
                          </motion.span>
                        )}
                      </div>

                      <span className="mt-1.5 block w-[100px] text-center text-[10px] font-medium leading-[1.15] text-slate-500">
                        {active.label}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Supporting Metrics */}
            <div className="grid grid-cols-3 gap-2.5">
              {otherMetrics.map((metric) => {
                const Icon = metric.icon;
                const isPulsing = pulseIndex === metric.index;

                return (
                  <div
                    key={metric.label}
                    className="flex flex-col items-center rounded-xl border border-white/70 bg-white/45 px-3 py-3.5 text-center shadow-[0_8px_24px_rgba(15,23,42,0.05)] backdrop-blur-xl"
                  >
                    <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg border border-blue-100/70 bg-blue-100/70 shadow-sm backdrop-blur-md">
                      <Icon className="h-3.5 w-3.5 text-blue-600" />
                    </div>

                    <div className="flex items-center gap-1">
                      <motion.span
                        animate={
                          isPulsing
                            ? {
                                scale: [1, 1.12, 1],
                              }
                            : {}
                        }
                        transition={{
                          duration: 0.35,
                        }}
                        className="text-lg font-extrabold text-slate-900"
                      >
                        {values[metric.index]}
                        {metric.suffix}
                      </motion.span>

                      {metric.live && (
                        <motion.span
                          animate={
                            isPulsing
                              ? {
                                  opacity: [0, 1, 0],
                                  y: [4, -3, -8],
                                }
                              : {
                                  opacity: 0,
                                }
                          }
                          transition={{
                            duration: 0.5,
                          }}
                          className="text-[10px] font-bold text-emerald-500"
                        >
                          ▲
                        </motion.span>
                      )}
                    </div>

                    <p className="mt-0.5 text-[10px] font-medium leading-tight text-slate-500">
                      {metric.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeUp>
      </div>

      {/* Pillars */}
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {pillars.map((pillar, i) => {
          const Icon = pillar.icon;

          return (
            <motion.div
              key={pillar.title}
              initial={{
                opacity: 0,
                y: 24,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                margin: "-60px",
              }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -3,
                boxShadow: "0 10px 28px rgba(37,99,235,0.10)",
              }}
              className="rounded-2xl border border-slate-100 bg-white p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">
                <Icon className="h-5 w-5 text-blue-600" />
              </div>

              <h3 className="mb-1.5 text-sm font-semibold text-slate-800">
                {pillar.title}
              </h3>

              <p className="text-xs leading-relaxed text-slate-500">
                {pillar.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </StackWrapper>
  );
}