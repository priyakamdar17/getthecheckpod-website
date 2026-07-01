"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="py-16 sm:py-24 bg-brand-red">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-sans font-bold text-5xl sm:text-6xl md:text-7xl text-brand-yellow leading-[1.08]"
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
              className="mt-8 sm:mt-10 space-y-5 text-brand-yellow/75 text-lg sm:text-xl leading-relaxed"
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full overflow-hidden rounded-xl"
            style={{ aspectRatio: "1/1" }}
          >
            <Image
              src="/images/photo-park.jpg"
              alt="Anika, Maya, and Priya"
              fill
              className="object-cover object-center"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
