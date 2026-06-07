"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const partners = [
  { name: "Ramp", src: "/images/partner-openai.png" },
  { name: "Cognition Lab", src: "/images/partner-cognition.png" },
  { name: "Kalshi", src: "/images/partner-4.png" },
  { name: "Banana Republic", src: "/images/partner-banana-republic.png" },
  { name: "Gap", src: "/images/partner-gap.png" },
];

export default function Partners() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm uppercase tracking-[0.2em] text-foreground/40 font-medium mb-10"
        >
          Select Collaborators
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap items-center gap-10 sm:gap-16"
        >
          {partners.map((partner) => (
            <div key={partner.name} className="relative h-10 sm:h-14 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300">
              <Image
                src={partner.src}
                alt={partner.name}
                width={180}
                height={56}
                className="h-full w-auto object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
