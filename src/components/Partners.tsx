"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const partners = [
  { name: "Ramp", src: "/images/partner-openai.png" },
  { name: "Cognition Lab", src: "/images/partner-cognition.png" },
  { name: "Kalshi", src: "/images/partner-4.png" },
  { name: "Banana Republic", src: "/images/partner-banana-republic.png" },
  { name: "Gap", src: "/images/partner-gap.png" },
  { name: "Known", src: null },
];

function KnownLogo() {
  return (
    <svg viewBox="0 0 120 60" className="h-full w-auto" fill="currentColor">
      <text x="0" y="28" fontFamily="system-ui, sans-serif" fontWeight="400" fontSize="28" letterSpacing="-0.5">kno</text>
      <text x="0" y="54" fontFamily="system-ui, sans-serif" fontWeight="400" fontSize="28" letterSpacing="-0.5">wn</text>
    </svg>
  );
}

function LogoItem({ partner }: { partner: (typeof partners)[0] }) {
  if (partner.name === "Known") {
    return (
      <div className="flex-shrink-0 h-14 sm:h-20 w-auto opacity-70 text-brand-yellow px-8 sm:px-12">
        <KnownLogo />
      </div>
    );
  }
  const needsInvert = partner.name !== "Gap";
  return (
    <div className={`flex-shrink-0 h-14 sm:h-20 w-auto opacity-80 px-8 sm:px-12 ${needsInvert ? "brightness-0 invert" : "rounded-lg overflow-hidden"}`}>
      <Image
        src={partner.src!}
        alt={partner.name}
        width={240}
        height={80}
        className="h-full w-auto object-contain"
      />
    </div>
  );
}

export default function Partners() {
  const doubled = [...partners, ...partners];

  return (
    <section className="py-14 sm:py-20 overflow-hidden bg-brand-deep-red">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mb-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm uppercase tracking-[0.2em] text-brand-yellow/40 font-medium"
        >
          Select Collaborators
        </motion.p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-brand-deep-red to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-brand-deep-red to-transparent z-10" />

        <motion.div
          className="flex items-center"
          animate={{ x: [0, -50 * partners.length * 4] }}
          transition={{
            x: {
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            },
          }}
          style={{ width: "fit-content" }}
        >
          {doubled.map((partner, i) => (
            <LogoItem key={`${partner.name}-${i}`} partner={partner} />
          ))}
          {doubled.map((partner, i) => (
            <LogoItem key={`${partner.name}-dup-${i}`} partner={partner} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
