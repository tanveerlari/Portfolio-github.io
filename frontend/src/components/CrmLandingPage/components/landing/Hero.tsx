import {
  Play,
  Users,
  CheckCircle2,
  DollarSign,
  TrendingUp,
} from "lucide-react";

import { useEffect, useState } from "react";
import DashboardPreview from "./DashboardPreview";
import { useContactModal } from "./ContactModalContext";

export default function Hero() {
  const { openModal } = useContactModal();

  const text =
    "Kaizennic helps you capture leads, automate follow-ups, and build stronger customer relationships — all in one powerful CRM platform.";

  const [typedText, setTypedText] = useState("");

  const [cursor, setCursor] = useState({
    x: 0,
    y: 0,
  });

  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    let index = 0;

    const typing = setInterval(() => {
      setTypedText(text.slice(0, index));
      index++;

      if (index > text.length) {
        clearInterval(typing);
      }
    }, 35);

    return () => clearInterval(typing);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursor({
        x: e.clientX,
        y: e.clientY,
      });

      setShowCursor(true);
    };

    const handleMouseLeave = () => {
      setShowCursor(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      className="
        section-pad
        relative
        overflow-hidden
        bg-cover
        bg-center
        bg-no-repeat
        pt-32
        pb-24
        md:pt-36
      "
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 0%, rgba(59,130,246,0.10), transparent 58%), linear-gradient(to bottom, #f8fafc, #ffffff)",
      }}
    >
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap");
      `}</style>

      {/* Cursor Glow */}
      <div
        className="
          pointer-events-none
          fixed
          z-[1]
          h-[320px]
          w-[320px]
          rounded-full
          transition-opacity
          duration-300
        "
        style={{
          left: cursor.x,
          top: cursor.y,
          transform: "translate(-50%, -50%)",
          opacity: showCursor ? 1 : 0,
          background:
            "radial-gradient(circle, rgba(59,130,246,0.16) 0%, rgba(96,165,250,0.08) 30%, rgba(147,197,253,0.03) 55%, transparent 75%)",
          filter: "blur(2px)",
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Badge */}
        <div
          className="
            mb-6
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-blue-50
            px-4
            py-1.5
            text-sm
            font-medium
            text-blue-600
          "
        >
          <span
            className="
              rounded-full
              bg-blue-600
              px-2
              py-0.5
              text-xs
              text-white
            "
          >
            New
          </span>

          Smart CRM for Modern Businesses
        </div>

        {/* Heading */}
        <h1
          className="
            mx-auto
            max-w-5xl
            overflow-hidden
            text-2xl
            font-extrabold
            leading-[1.25]
            tracking-tight
            sm:text-3xl
            md:text-5xl
            md:leading-tight
          "
        >
          <span className="block animate-[slideUp_0.8s_ease-out_forwards]">
            <span className="fade-text block md:inline">
              Turn Conversations{" "}
            </span>

            <span className="fade-text block md:inline">
              into Lasting
            </span>
          </span>

          <span className="block opacity-0 animate-[slideUp_0.8s_ease-out_0.15s_forwards]">
            <span className="block md:inline">
              Customer Relationships.{" "}
            </span>

            <span
              className="gradient-text block md:inline"
              style={{
                fontFamily: "'Caveat', cursive",
                fontWeight: 700,
              }}
            >
              Effortlessly.
            </span>
          </span>
        </h1>

        {/* Description */}
        <p
          className="
            mx-auto
            mt-5
            min-h-[56px]
            max-w-2xl
            px-2
            text-base
            text-slate-500
            md:text-lg
          "
        >
          {typedText}
          <span className="ml-1 animate-pulse font-light">|</span>
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={openModal}
            className="
              inline-flex
              h-[42px]
              min-w-[120px]
              items-center
              justify-center
              rounded-xl
              border
              border-white/40
              bg-gradient-to-b
              from-[#69a8ff]
              via-[#3183f7]
              to-[#1670ed]
              px-6
              text-sm
              font-semibold
              text-white
              shadow-[0_4px_12px_rgba(37,99,235,0.40),inset_0_1px_1px_rgba(255,255,255,0.45)]
              transition-all
              duration-200
              hover:-translate-y-[1px]
              hover:brightness-105
              hover:shadow-[0_7px_20px_rgba(37,99,235,0.45)]
              active:translate-y-0
            "
          >
            Try for free
          </button>

          <a
            href="#"
            className="
              inline-flex
              h-[42px]
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-slate-200
              bg-white/80
              px-6
              text-sm
              font-semibold
              text-slate-700
              backdrop-blur-sm
              transition-all
              duration-200
              hover:-translate-y-[1px]
              hover:bg-white
            "
          >
            <Play className="h-4 w-4" />
            Watch Demo
          </a>
        </div>

        {/* Trust */}
        <div
          className="
            mt-8
            flex
            items-center
            justify-center
            gap-2
            text-sm
            text-slate-500
          "
        >
          <span>Trusted by 10,000+ teams · ⭐ 4.8/5</span>
        </div>
      </div>

      {/* Dashboard Preview */}
      <div
        className="
          relative
          z-10
          mx-auto
          mt-14
          w-full
          max-w-[1500px]
          px-3
          sm:px-5
          lg:px-8
          xl:px-10
        "
      >
        {/* Outer Dashboard Frame */}
        <div
          className="
            relative
            h-[430px]
            w-full
            overflow-hidden
            rounded-2xl
            border
            border-slate-200
            bg-white
            shadow-[0_10px_40px_rgba(15,23,42,0.10)]
            sm:h-[510px]
            md:h-[590px]
            lg:h-[650px]
            xl:h-[690px]
          "
        >
          {/* Dashboard */}
          <div className="relative z-[1] h-full w-full min-w-0">
            <DashboardPreview />
          </div>
        </div>
      </div>

      {/* Hero → Features Fade */}
      <div
        className="
          pointer-events-none
          absolute
          bottom-0
          left-0
          z-20
          h-48
          w-full
          bg-gradient-to-b
          from-transparent
          via-white/70
          to-white
        "
      />
    </section>
  );
}