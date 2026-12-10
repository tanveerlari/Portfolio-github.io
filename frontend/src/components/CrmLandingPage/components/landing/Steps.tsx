"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  UserPlus,
  LayoutList,
  Mail,
  BarChart2,
  TrendingUp,
} from "lucide-react";
import StackWrapper from "./StackWrapper";

const STEPS = [
  {
    icon: UserPlus,
    number: "1",
    title: "Capture Leads",
    description:
      "Collect leads from your website, forms, and campaigns in one place.",
  },
  {
    icon: LayoutList,
    number: "2",
    title: "Organize & Segment",
    description:
      "Automatically sort contacts into the right segments for better targeting.",
  },
  {
    icon: Mail,
    number: "3",
    title: "Engage & Nurture",
    description:
      "Send personalized messages and follow-ups at the right time.",
  },
  {
    icon: BarChart2,
    number: "4",
    title: "Track Progress",
    description: "Monitor deals, activities, and pipeline in real time.",
  },
  {
    icon: TrendingUp,
    number: "5",
    title: "Close & Grow",
    description:
      "Turn more leads into loyal customers and scale your business.",
  },
];

const ARCS = [
  { d: "M 100,28 A 100,38 0 0,1 300,28", delay: 0.3 },
  { d: "M 300,28 A 100,38 0 0,0 500,28", delay: 0.55 },
  { d: "M 500,28 A 100,38 0 0,1 700,28", delay: 0.8 },
  { d: "M 700,28 A 100,38 0 0,0 900,28", delay: 1.05 },
];

export default function Steps() {
  const sectionRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <StackWrapper
      id="how-it-works"
      className="bg-white overflow-hidden pt-8 md:pt-10"
    >
      {/* ── Badge ── */}
      <motion.div
        className="flex justify-center mb-6"
        initial={{ opacity: 0, y: -12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full tracking-wide uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
          How Kaizennic Works
        </span>
      </motion.div>

      {/* ── Heading ── */}
      <motion.div
        className="text-center max-w-2xl mx-auto mb-20"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
      >
<h2 className="text-2xl md:text-4xl font-extrabold leading-tight text-slate-900">
  From First Click to{" "}
  <span className="italic font-[cursive] tracking-wide text-blue-600 blur-[0.4px]">
    Lasting Customers
  </span>
</h2>
        <p className="text-slate-500 mt-4 text-sm md:text-base">
          Get your CRM up and running in minutes. Our simple process helps you
          capture, nurture, and convert leads — without the complexity.
        </p>
      </motion.div>

      {/* ── Steps ── */}
      <div ref={sectionRef}>

        {/* ════ DESKTOP ════ */}
        <div className="hidden md:block relative">
          <div
            className="absolute top-0 left-0 w-full pointer-events-none z-0"
            style={{ height: 56 }}
          >
            <svg
              viewBox="0 0 1000 56"
              className="w-full"
              style={{ height: 56, overflow: "visible" }}
              preserveAspectRatio="none"
            >
              {ARCS.map((arc, i) => (
                <path
                  key={`base-${i}`}
                  d={arc.d}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="2"
                  strokeDasharray="7 5"
                />
              ))}
              {ARCS.map((arc, i) => (
                <motion.path
                  key={`anim-${i}`}
                  d={arc.d}
                  fill="none"
                  stroke="url(#arcGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="7 5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={
                    sectionInView
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{
                    pathLength: {
                      duration: 0.65,
                      delay: arc.delay,
                      ease: "easeInOut",
                    },
                    opacity: { duration: 0.15, delay: arc.delay },
                  }}
                />
              ))}
              <defs>
                <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#93c5fd" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="grid grid-cols-5 gap-4 relative z-10">
            {STEPS.map((step, i) => (
              <DesktopStepCard
                key={step.number}
                step={step}
                index={i}
                inView={sectionInView}
              />
            ))}
          </div>
        </div>

        {/* ════ MOBILE — Gradient Cards with Connectors ════ */}
        <div className="md:hidden flex flex-col">
          {STEPS.map((step, i) => (
            <MobileStepCard
              key={step.number}
              step={step}
              index={i}
              inView={sectionInView}
              isLast={i === STEPS.length - 1}
            />
          ))}
        </div>

      </div>
    </StackWrapper>
  );
}

/* ── Desktop Step Card ── */
function DesktopStepCard({
  step,
  index,
  inView,
}: {
  step: (typeof STEPS)[number];
  index: number;
  inView: boolean;
}) {
  const Icon = step.icon;
  return (
    <motion.div
      className="flex flex-col items-center text-center group"
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.15 + index * 0.12,
      }}
    >
      <motion.div
        className="
          relative w-14 h-14 rounded-full
          bg-white border-2 border-slate-100
          flex items-center justify-center mb-5
          shadow-[0_4px_16px_rgba(37,99,235,0.10)]
          group-hover:border-blue-300
          group-hover:shadow-[0_6px_22px_rgba(37,99,235,0.20)]
          transition-all duration-300
        "
        whileHover={{ scale: 1.12, rotate: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
      >
        <Icon className="w-5 h-5 text-blue-500" />
        <motion.span
          className="
            absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full
            bg-blue-500 text-white text-[10px] font-bold
            flex items-center justify-center shadow-sm
          "
          initial={{ scale: 0, rotate: -30 }}
          animate={inView ? { scale: 1, rotate: 0 } : {}}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 18,
            delay: 0.35 + index * 0.12,
          }}
        >
          {step.number}
        </motion.span>
      </motion.div>

      <motion.h3
        className="font-semibold text-slate-800 text-sm mb-1.5 group-hover:text-blue-600 transition-colors duration-200"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.28 + index * 0.12 }}
      >
        {step.title}
      </motion.h3>

      <motion.p
        className="text-xs text-slate-500 leading-relaxed max-w-[130px]"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.38 + index * 0.12 }}
      >
        {step.description}
      </motion.p>
    </motion.div>
  );
}

/* ── Mobile Step Card ── */
function MobileStepCard({
  step,
  index,
  inView,
  isLast,
}: {
  step: (typeof STEPS)[number];
  index: number;
  inView: boolean;
  isLast: boolean;
}) {
  const Icon = step.icon;
  const fromLeft = index % 2 === 0;

  return (
    <div className="relative">
      {/* Step Card */}
      <motion.div
        className="
          relative rounded-2xl border border-slate-100
          bg-gradient-to-br from-white to-blue-50/50
          p-4 flex items-center gap-4 overflow-hidden
          shadow-[0_2px_12px_rgba(37,99,235,0.07)]
        "
        initial={{ opacity: 0, x: fromLeft ? -36 : 36 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
          delay: 0.15 + index * 0.11,
        }}
        whileHover={{
          scale: 1.015,
          boxShadow: "0 6px 24px rgba(37,99,235,0.13)",
        }}
      >
        {/* Large watermark number */}
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[56px] font-black text-blue-100 select-none leading-none pointer-events-none">
          {step.number}
        </span>

        {/* Left accent bar */}
        <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl bg-gradient-to-b from-blue-400 to-blue-600" />

        {/* Icon */}
        <motion.div
          className="
            relative shrink-0 ml-2
            w-11 h-11 rounded-xl
            bg-white border border-slate-100
            flex items-center justify-center
            shadow-[0_3px_10px_rgba(37,99,235,0.12)]
          "
          whileHover={{ scale: 1.1, rotate: -6 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          <Icon className="w-4.5 h-4.5 text-blue-500" style={{ width: 18, height: 18 }} />

          {/* Number badge */}
          <motion.span
            className="
              absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full
              bg-blue-500 text-white text-[9px] font-bold
              flex items-center justify-center shadow-sm
            "
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 18,
              delay: 0.25 + index * 0.11,
            }}
          >
            {step.number}
          </motion.span>
        </motion.div>

        {/* Content */}
        <div className="relative z-10 flex-1 min-w-0">
          <motion.h3
            className="font-semibold text-slate-800 text-sm mb-0.5"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.35, delay: 0.25 + index * 0.11 }}
          >
            {step.title}
          </motion.h3>
          <motion.p
            className="text-xs text-slate-500 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.35, delay: 0.33 + index * 0.11 }}
          >
            {step.description}
          </motion.p>
        </div>
      </motion.div>

      {/* Connector between cards */}
      {!isLast && (
        <motion.div
          className="flex flex-col items-center py-1.5 gap-[3px]"
          initial={{ opacity: 0, scaleY: 0 }}
          animate={inView ? { opacity: 1, scaleY: 1 } : {}}
          transition={{
            duration: 0.4,
            ease: "easeOut",
            delay: 0.3 + index * 0.11,
          }}
          style={{ originY: 0 }}
        >
          <div className="w-px h-3 bg-gradient-to-b from-blue-300 to-blue-400" />
          <div className="w-2 h-2 rounded-full border-2 border-blue-400 bg-white" />
          <div className="w-px h-3 bg-gradient-to-b from-blue-400 to-blue-300" />
        </motion.div>
      )}
    </div>
  );
}