"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function SubscribeModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"email" | "thankyou">("email");

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  function handleClose() {
    setOpen(false);
    setStep("email");
  }

  function handleSubscribe() {
    window.open("https://getthecheckpod.substack.com/subscribe", "_blank");
    setStep("thankyou");
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4 pointer-events-none"
          >
            <div className="bg-brand-yellow rounded-3xl p-8 sm:p-10 max-w-md w-full pointer-events-auto shadow-2xl">
              <AnimatePresence mode="wait">
                {step === "email" ? (
                  <motion.div
                    key="email"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="text-center"
                  >
                    <h2 className="font-serif text-2xl sm:text-3xl text-brand-red leading-tight">
                      Join our community
                    </h2>

                    <p className="mt-3 text-foreground/50 text-sm leading-relaxed">
                      Get the latest in tech every week, exclusive interviews, and access to subscriber only events.
                    </p>

                    <div className="mt-6 flex gap-2">
                      <input
                        type="email"
                        placeholder="name@email.com"
                        className="flex-1 bg-white border border-foreground/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-brand-red transition-colors"
                      />
                      <button
                        onClick={handleSubscribe}
                        className="bg-brand-red hover:bg-brand-deep-red text-white font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
                      >
                        Subscribe
                      </button>
                    </div>

                    <button
                      onClick={handleClose}
                      className="mt-5 text-foreground/30 hover:text-foreground/60 text-xs transition-colors"
                    >
                      No thanks, I never miss a show.
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="thankyou"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center"
                  >
                    <div className="text-4xl mb-3">🎉</div>
                    <h2 className="font-serif text-2xl sm:text-3xl text-brand-red leading-tight">
                      You&apos;re in!
                    </h2>

                    <p className="mt-3 text-foreground/50 text-sm leading-relaxed">
                      Want to take it a step further? Join our community to access exclusive events.
                    </p>

                    <Link
                      href="/join"
                      onClick={handleClose}
                      className="mt-6 inline-flex items-center gap-2 bg-brand-red hover:bg-brand-deep-red text-white font-semibold px-7 py-3.5 rounded-xl text-sm transition-colors"
                    >
                      Take me there
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>

                    <button
                      onClick={handleClose}
                      className="mt-4 text-foreground/30 hover:text-foreground/60 text-xs transition-colors block mx-auto"
                    >
                      Maybe later
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
