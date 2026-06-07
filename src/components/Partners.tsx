"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const partners = [
  { name: "OpenAI", src: "/images/partner-openai.png" },
  { name: "Cognition Lab", src: "/images/partner-cognition.png" },
  { name: "Partner", src: "/images/partner-4.png" },
  { name: "Banana Republic", src: "/images/partner-banana-republic.png" },
  { name: "Gap", src: "/images/partner-gap.png" },
];

export default function Partners() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl sm:text-3xl font-medium text-foreground"
        >
          Select Collaborators
        </motion.h3>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center gap-8 sm:gap-12"
        >
          {partners.map((partner) => (
            <div key={partner.name} className="relative h-12 sm:h-16 w-auto">
              <Image
                src={partner.src}
                alt={partner.name}
                width={150}
                height={64}
                className="h-full w-auto object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
