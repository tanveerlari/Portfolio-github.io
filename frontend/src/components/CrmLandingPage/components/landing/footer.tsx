import {
  ArrowUp,
  AtSign,
  Camera,
  BriefcaseBusiness,
  Code2,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useContactModal } from "./ContactModalContext";
import logoImg from "../../../CmsFrontend/app/icon.png";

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

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Integrations", href: "#integrations" },
    { label: "Changelog", href: "#changelog" },
  ],
  Resources: [
    { label: "Documentation", href: "#docs" },
    { label: "Tutorials", href: "#tutorials" },
    { label: "Blog", href: "#blog" },
    { label: "Support", href: "#support" },
  ],
  Company: [
    { label: "About", href: "#about" },
    { label: "Careers", href: "#careers" },
    { label: "Contact", href: "#contact" },
    { label: "Partners", href: "#partners" },
  ],
};

const socials = [
  {
    icon: AtSign,
    href: "https://twitter.com/kaizennic",
    label: "X",
  },
  {
    icon: Camera,
    href: "https://instagram.com/kaizennic.hq",
    label: "Instagram",
  },
  {
    icon: BriefcaseBusiness,
    href: "https://www.linkedin.com/company/kaizennic/posts/",
    label: "LinkedIn",
  },
  {
    icon: Code2,
    href: "https://github.com/kaizennic",
    label: "GitHub",
  },
];

function FooterLink({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group relative inline-flex w-fit items-center text-sm text-slate-500 transition-colors hover:text-slate-900"
    >
      {label}

      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-slate-900 transition-all duration-300 group-hover:w-full" />
    </a>
  );
}

export default function Footer() {
  const { openModal } = useContactModal();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#e9e9ec] pt-6 md:pt-8">
      <div className="relative w-full px-4 sm:px-8">
        {/* CTA banner */}
        <FadeUp>
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.25 }}
            className="relative overflow-hidden rounded-t-3xl bg-gradient-to-b from-slate-500/60 via-slate-900 to-black px-6 py-16 text-center sm:px-12 sm:py-20"
          >
            <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl">
              Ready to transform your data?
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm text-slate-300 md:text-base">
              Join thousands of data-driven professionals who are creating
              beautiful visualizations in minutes.
            </p>

            <motion.button
              type="button"
              onClick={openModal}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition-shadow hover:shadow-xl"
            >
              Start for free
            </motion.button>
          </motion.div>
        </FadeUp>

        {/* Footer card */}
        <FadeUp delay={0.05}>
          <div className="relative -mt-6 overflow-hidden rounded-3xl bg-white px-6 pt-10 shadow-sm sm:px-12">
            <div className="grid gap-10 pb-10 md:grid-cols-[1.3fr_0.8fr_0.8fr_0.8fr]">
              {/* Brand column */}
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg bg-slate-900">
                    <img
                      src={logoImg}
                      alt="Kaizennic logo"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <span className="text-lg font-bold text-slate-900">
                    Kaizennic
                  </span>
                </div>

                <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
                  Custom CRM, ERP, and CMS systems built around how your
                  business actually works — not the other way around.
                </p>

                <div className="mt-5 flex gap-3">
                  {socials.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:text-slate-900"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Link columns */}
              {Object.entries(footerLinks).map(([title, links]) => (
                <div key={title}>
                  <h4 className="mb-4 text-sm font-semibold text-slate-900">
                    {title}
                  </h4>

                  <div className="flex flex-col gap-3">
                    {links.map((link) => (
                      <FooterLink
                        key={link.label}
                        {...link}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom bar */}
            <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 py-6 sm:flex-row">
              <p className="text-xs text-slate-500">
                © 2026 Kaizennic. All rights reserved.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                <a
                  href="#"
                  className="text-xs text-slate-500 underline-offset-2 transition-colors hover:text-slate-900 hover:underline"
                >
                  Privacy Policy
                </a>

                <a
                  href="#"
                  className="text-xs text-slate-500 underline-offset-2 transition-colors hover:text-slate-900 hover:underline"
                >
                  Terms of Service
                </a>

                <a
                  href="#"
                  className="text-xs text-slate-500 underline-offset-2 transition-colors hover:text-slate-900 hover:underline"
                >
                  Cookies Settings
                </a>
              </div>
            </div>

            {/* Responsive watermark */}
            <div className="relative flex h-28 w-full items-center justify-center overflow-hidden sm:h-40 md:h-48">
              <span
                className="pointer-events-none select-none text-center font-extrabold leading-none tracking-tight text-slate-100"
                style={{
                  fontSize: "clamp(3.2rem, 17vw, 14rem)",
                  maxWidth: "100%",
                  width: "100%",
                }}
              >
                Kaizennic
              </span>
            </div>
          </div>
        </FadeUp>
      </div>

      {/* WhatsApp floating button */}
      <motion.a
        href="https://wa.me/917410569185"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -3, scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Chat on WhatsApp"
        className="fixed bottom-[4.5rem] right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-200 transition-colors hover:bg-[#1ebe5d]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </motion.a>

      {/* Scroll to top */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg transition-colors hover:bg-slate-800"
      >
        <ArrowUp className="h-4 w-4" />
      </motion.button>
    </footer>
  );
}