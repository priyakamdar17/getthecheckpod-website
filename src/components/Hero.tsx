"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-white pt-6 pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-3 gap-3 sm:gap-4"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/hero-1.png"
              alt="Anika, Maya, and Priya"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/hero-2.jpg"
              alt="Recording a podcast episode"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/hero-3.jpg"
              alt="At an event"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-xl sm:text-2xl md:text-3xl font-medium text-foreground leading-snug max-w-md"
        >
          Three best friends talking about tech the way our group chat does.
        </motion.h2>
      </div>
    </section>
  );
}
