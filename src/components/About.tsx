"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="bg-brand-yellow py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl sm:text-3xl md:text-4xl font-medium text-foreground"
        >
          About Anika,{" "}
          <br className="sm:hidden" />
          Maya, &amp; Priya
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 max-w-2xl space-y-4 text-foreground/80 text-base sm:text-lg leading-relaxed"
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
