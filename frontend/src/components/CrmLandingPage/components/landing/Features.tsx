"use client";

import {
  Flag,
  Layers,
  Users2,
  PieChart,
  Gauge,
  Puzzle,
  Zap,
  BarChart3,
} from "lucide-react";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import StackWrapper from "./StackWrapper";

import {
  ResponsiveContainer,
  Tooltip,
  Line,
  LineChart as RechartsLineChart,
} from "recharts";

/* =========================================================
   FADE UP ANIMATION
========================================================= */

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.15,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
            }
          : {}
      }
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================
   ANIMATED BAR
========================================================= */

function AnimatedBar({
  height,
  delay = 0,
}: {
  height: number;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ height: 0 }}
      whileInView={{ height: `${height}%` }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="w-full rounded-t-md bg-gradient-to-t from-blue-600 to-blue-400"
    />
  );
}

/* =========================================================
   WORKFLOW ITEM
========================================================= */

function WorkflowItem({
  icon: Icon,
  title,
  description,
  delay,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <FadeUp delay={delay} className="flex gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
        <Icon size={17} />
      </div>

      <div>
        <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          {description}
        </p>
      </div>
    </FadeUp>
  );
}

/* =========================================================
   INTEGRATION ITEM
========================================================= */

function IntegrationItem({
  icon: Icon,
  title,
  color,
  delay,
}: {
  icon: React.ElementType;
  title: string;
  color: string;
  delay: number;
}) {
  return (
    <FadeUp
      delay={delay}
      className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-sm"
    >
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-lg ${color}`}
      >
        <Icon size={17} />
      </div>

      <span className="text-sm font-medium text-slate-700">{title}</span>
    </FadeUp>
  );
}

/* =========================================================
   SNAPSHOT ITEM
========================================================= */

function SnapshotItem({
  title,
  value,
  change,
  delay,
}: {
  title: string;
  value: string;
  change: string;
  delay: number;
}) {
  return (
    <FadeUp
      delay={delay}
      className="rounded-xl border border-slate-100 bg-white p-3"
    >
      <p className="text-[11px] font-medium text-slate-400">{title}</p>

      <div className="mt-1 flex items-end justify-between gap-2">
        <span className="text-lg font-bold text-slate-900">{value}</span>
        <span className="text-[10px] font-semibold text-emerald-500">
          {change}
        </span>
      </div>
    </FadeUp>
  );
}

/* =========================================================
   ULTRA-SMOOTH CUSTOM CURSOR WITH DATE PILL
========================================================= */

function CustomCursor(props: any) {
  const { points, height, payload } = props;
  if (!points || !points[0]) return null;

  const x = points[0].x;
  const activeItem = payload && payload[0] ? payload[0].payload : null;
  const datePillText = activeItem?.date || "";

  return (
    <g
      style={{
        transform: `translate3d(${x}px, 0, 0)`,
        transition: "transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
    >
      {/* Soft background glow line */}
      <line
        x1={0}
        y1={10}
        x2={0}
        y2={height - 25}
        stroke="#93c5fd"
        strokeWidth={3}
        opacity={0.4}
      />
      {/* Solid vertical cursor line */}
      <line
        x1={0}
        y1={10}
        x2={0}
        y2={height - 25}
        stroke="#3b82f6"
        strokeWidth={1.5}
        strokeDasharray="4 4"
      />

      {/* Date Pill Capsule at bottom of cursor line */}
      {datePillText && (
        <foreignObject
          x={-40}
          y={height - 20}
          width={80}
          height={32}
          style={{ overflow: "visible" }}
        >
          <div className="flex items-center justify-center">
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-800 shadow-md">
              {datePillText}
            </span>
          </div>
        </foreignObject>
      )}
    </g>
  );
}

/* =========================================================
   SMOOTH TOOLTIP (With Rupee Symbol ₹)
========================================================= */

function SmoothTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number;
    color?: string;
    payload?: {
      fullDate?: string;
    };
  }>;
}) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const fullDate = payload[0]?.payload?.fullDate || "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 6, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="w-48 rounded-xl border border-slate-200/90 bg-white/95 p-3.5 shadow-xl shadow-blue-900/10 backdrop-blur-md"
    >
      <p className="mb-2 text-xs font-semibold text-slate-900 font-sans">
        {fullDate}
      </p>

      <div className="space-y-2">
        {payload.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className="flex items-center justify-between text-xs"
          >
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: item.color || "#2563eb",
                }}
              />
              <span className="text-slate-500 font-normal lowercase">
                {item.name}
              </span>
            </div>

            <span className="font-mono font-bold text-slate-900">
              ₹
              {typeof item.value === "number"
                ? item.value.toLocaleString("en-IN")
                : item.value}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* =========================================================
   CHART DATA
========================================================= */

const chartData = [
  { date: "Jan 12", fullDate: "Fri, Jan 12", revenue: 4200, costs: 6800 },
  { date: "Jan 13", fullDate: "Sat, Jan 13", revenue: 5600, costs: 6200 },
  { date: "Jan 14", fullDate: "Sun, Jan 14", revenue: 7200, costs: 5200 },
  { date: "Jan 15", fullDate: "Mon, Jan 15", revenue: 8400, costs: 4100 },
  { date: "Jan 16", fullDate: "Tue, Jan 16", revenue: 8729, costs: 3463 },
  { date: "Jan 17", fullDate: "Wed, Jan 17", revenue: 7900, costs: 3900 },
  { date: "Jan 18", fullDate: "Thu, Jan 18", revenue: 6400, costs: 5100 },
  { date: "Jan 19", fullDate: "Fri, Jan 19", revenue: 4900, costs: 6400 },
  { date: "Jan 20", fullDate: "Sat, Jan 20", revenue: 4200, costs: 7300 },
  { date: "Jan 21", fullDate: "Sun, Jan 21", revenue: 4600, costs: 7500 },
  { date: "Jan 22", fullDate: "Mon, Jan 22", revenue: 5800, costs: 6700 },
  { date: "Jan 23", fullDate: "Tue, Jan 23", revenue: 7300, costs: 5600 },
  { date: "Jan 24", fullDate: "Wed, Jan 24", revenue: 8500, costs: 4400 },
];

/* =========================================================
   MAIN FEATURES COMPONENT
========================================================= */

export default function Features() {
  return (
    <StackWrapper
      id="features"
      className="bg-white pt-8 pb-8 md:pt-10 md:pb-10"
    >
      {/* SECTION HEADER */}
      <FadeUp>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
            <Zap size={13} />
            Powerful Features
          </div>

          <h2 className="mx-auto text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            <span className="block whitespace-nowrap">We Build Systems</span>
            <span className="block whitespace-nowrap">
              <span className="font-script text-4xl font-normal text-blue-600 sm:text-5xl">
                Businesses
              </span>{" "}
              Actually Trust
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Everything you need to manage leads, automate workflows, track
            performance, and grow your business from one powerful CRM platform.
          </p>
        </div>
      </FadeUp>

      {/* FEATURE GRID */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {/* CARD 1 - SMARTER TRACKING */}
        <FadeUp
          delay={0.05}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Smarter Tracking
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Keep every lead organized.
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Flag size={19} />
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600">
                  Lead Progress
                </span>
                <span className="text-xs font-semibold text-blue-600">
                  78%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "78%" }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full rounded-full bg-blue-600"
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-white p-2 text-center">
                  <p className="text-sm font-bold text-slate-900">124</p>
                  <p className="text-[9px] text-slate-400">New</p>
                </div>
                <div className="rounded-lg bg-white p-2 text-center">
                  <p className="text-sm font-bold text-slate-900">86</p>
                  <p className="text-[9px] text-slate-400">Active</p>
                </div>
                <div className="rounded-lg bg-white p-2 text-center">
                  <p className="text-sm font-bold text-slate-900">42</p>
                  <p className="text-[9px] text-slate-400">Won</p>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* CARD 2 - AUTOMATE WORKFLOWS */}
        <FadeUp
          delay={0.1}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Automate Workflows
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Save time with smart automation.
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Layers size={19} />
              </div>
            </div>

            <div className="space-y-4">
              <WorkflowItem
                icon={Users2}
                title="New Lead Added"
                description="Automatically assign incoming leads."
                delay={0.15}
              />
              <WorkflowItem
                icon={Gauge}
                title="Lead Scored"
                description="Prioritize prospects based on activity."
                delay={0.2}
              />
              <WorkflowItem
                icon={Puzzle}
                title="Follow-up Triggered"
                description="Send personalized follow-up messages."
                delay={0.25}
              />
            </div>
          </div>
        </FadeUp>

        {/* CARD 3 - SEAMLESS INTEGRATIONS */}
        <FadeUp
          delay={0.15}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Seamless Integrations
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Connect the tools you already use.
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Puzzle size={19} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <IntegrationItem
                icon={Zap}
                title="Automation"
                color="bg-blue-50 text-blue-600"
                delay={0.15}
              />
              <IntegrationItem
                icon={Users2}
                title="Contacts"
                color="bg-indigo-50 text-indigo-600"
                delay={0.2}
              />
              <IntegrationItem
                icon={BarChart3}
                title="Analytics"
                color="bg-cyan-50 text-cyan-600"
                delay={0.25}
              />
              <IntegrationItem
                icon={Layers}
                title="Projects"
                color="bg-violet-50 text-violet-600"
                delay={0.3}
              />
            </div>
          </div>
        </FadeUp>

        {/* CARD 4 - SALES SNAPSHOT */}
        <FadeUp
          delay={0.2}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Sales Snapshot
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  See your performance at a glance.
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <PieChart size={19} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <SnapshotItem
                title="Total Revenue"
                value="₹48.2K"
                change="+18.4%"
                delay={0.2}
              />
              <SnapshotItem
                title="New Leads"
                value="1,284"
                change="+12.6%"
                delay={0.25}
              />
              <SnapshotItem
                title="Conversion"
                value="24.8%"
                change="+5.2%"
                delay={0.3}
              />
              <SnapshotItem
                title="Deals Won"
                value="186"
                change="+9.8%"
                delay={0.35}
              />
            </div>

            <div className="mt-5 flex h-24 items-end gap-2 rounded-xl bg-slate-50 p-3">
              <AnimatedBar height={35} delay={0.1} />
              <AnimatedBar height={48} delay={0.15} />
              <AnimatedBar height={42} delay={0.2} />
              <AnimatedBar height={62} delay={0.25} />
              <AnimatedBar height={56} delay={0.3} />
              <AnimatedBar height={74} delay={0.35} />
              <AnimatedBar height={68} delay={0.4} />
              <AnimatedBar height={88} delay={0.45} />
            </div>
          </div>
        </FadeUp>

        {/* ===================================================
            CARD 5 - VISUAL GROWTH (Revenue & Cost Legend with ₹ + Ultra Smooth Cursor)
        =================================================== */}

        <FadeUp
          delay={0.25}
          className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm md:col-span-2"
        >
          {/* Subtle Radial Blue Dot Grid Pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage: `radial-gradient(#3b82f6 0.9px, transparent 0.9px)`,
              backgroundSize: "16px 16px",
              maskImage:
                "radial-gradient(ellipse at center, black 35%, transparent 85%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 35%, transparent 85%)",
            }}
          />

          <div className="relative z-10 flex h-full flex-col">
            {/* Header: Title + Revenue/Costs Legend in Rupees (₹) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 sm:p-5">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Visual Growth</h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Track lead trends and monitor revenue with ease.
                </p>
              </div>

              {/* Revenue & Costs Display Badges */}
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50/70 px-3 py-1.5 shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-blue-600" />
                  <span className="text-xs font-medium text-slate-600">Revenue:</span>
                  <span className="text-xs font-bold text-slate-900">₹8,729</span>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-slate-400" />
                  <span className="text-xs font-medium text-slate-600">Costs:</span>
                  <span className="text-xs font-bold text-slate-900">₹3,463</span>
                </div>
              </div>
            </div>

            {/* Interactive Wave Chart Area */}
            <div
              className="flex-1 overflow-hidden px-2 pb-2 outline-none select-none"
              style={{ minHeight: 250 }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <RechartsLineChart
                  data={chartData}
                  margin={{ top: 25, right: 35, bottom: 35, left: 35 }}
                >
                  <Tooltip
                    content={<SmoothTooltip />}
                    cursor={<CustomCursor />}
                    offset={15}
                    isAnimationActive={true}
                    animationDuration={200}
                    animationEasing="ease-out"
                  />

                  {/* Revenue Curve */}
                  <Line
                    type="natural"
                    dataKey="revenue"
                    name="revenue"
                    stroke="#2563eb"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{
                      r: 5,
                      fill: "#2563eb",
                      stroke: "#ffffff",
                      strokeWidth: 2.5,
                    }}
                    animationDuration={1200}
                  />

                  {/* Costs Curve */}
                  <Line
                    type="natural"
                    dataKey="costs"
                    name="costs"
                    stroke="#94a3b8"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{
                      r: 5,
                      fill: "#64748b",
                      stroke: "#ffffff",
                      strokeWidth: 2.5,
                    }}
                    animationDuration={1400}
                  />
                </RechartsLineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </FadeUp>
      </div>
    </StackWrapper>
  );
}