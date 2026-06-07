"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="py-24 sm:py-32 bg-brand-yellow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl text-foreground leading-[1.1]"
        >
          About Anika,{" "}
          <br className="hidden sm:block" />
          Maya, &amp; Priya
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 sm:mt-10 max-w-xl space-y-5 text-foreground/60 text-lg sm:text-xl leading-relaxed"
        >
          <p>
            We&apos;re three best friends working at tech startups. We were
            constantly yapping about the latest headlines and tech hot takes, so
            we started Get the Check.
          </p>
          <p>
            Over the past year, we&apos;ve built our podcast and social media
            from the ground up: researching, interviewing, editing, and branding
            it ourselves.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
