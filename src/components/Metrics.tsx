"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function CountUp({
  end,
  duration = 1.2,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    if (!inView) return;
    function animate(timestamp: number) {
      if (!startTime.current) startTime.current = timestamp;
      const elapsed = timestamp - startTime.current;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * end);
      if (progress < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }, [inView, end, duration]);

  const display = decimals > 0 ? count.toFixed(decimals) : Math.round(count);
  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

function CountUpText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  return <span ref={ref}>{inView ? text : " "}</span>;
}

const metrics = [
  {
    render: () => <CountUp end={10} suffix="M+" />,
    label: "Views on Social Media",
  },
  {
    render: () => <CountUp end={25} suffix="K" />,
    label: "Followers",
  },
  {
    render: () => (
      <>
        <CountUpText text="Top " />
        <CountUp end={50} />
      </>
    ),
    label: "Technology Podcast\non Spotify",
  },
  {
    render: () => <CountUp end={7.5} suffix="%" decimals={1} />,
    label: "Engagement Rate",
  },
];

export default function Metrics() {
  return (
    <section className="py-16 sm:py-20 bg-brand-red">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="text-center sm:text-left"
            >
              <div className="text-5xl sm:text-6xl md:text-7xl font-bold text-brand-yellow tabular-nums tracking-tight">
                {m.render()}
              </div>
              <div className="mt-3 text-base sm:text-lg text-brand-yellow/60 whitespace-pre-line">
                {m.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
