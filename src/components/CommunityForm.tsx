"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  {
    id: "city",
    number: 1,
    question: "What city are you based in?",
    type: "text" as const,
    placeholder: "Type your answer here...",
  },
  {
    id: "whoToMeet",
    number: 2,
    question: "Who do you want to meet?",
    type: "text" as const,
    placeholder: "Founders, engineers, investors...",
  },
  {
    id: "age",
    number: 3,
    question: "How old are you?",
    type: "number" as const,
    placeholder: "25",
  },
  {
    id: "linkedin",
    number: 4,
    question: "LinkedIn profile URL",
    type: "url" as const,
    placeholder: "https://linkedin.com/in/yourprofile",
  },
  {
    id: "email",
    number: 5,
    question: "Email address",
    type: "email" as const,
    placeholder: "you@example.com",
  },
];

export default function CommunityForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [direction, setDirection] = useState(1);
  const inputRef = useRef<HTMLInputElement>(null);

  const totalSteps = questions.length;
  const isLastStep = step === totalSteps - 1;
  const current = questions[step];
  const currentValue = current ? answers[current.id] || "" : "";

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 300);
    return () => clearTimeout(timer);
  }, [step]);

  const goNext = useCallback(() => {
    if (!currentValue.trim()) return;
    if (isLastStep) {
      handleSubmit();
    } else {
      setDirection(1);
      setStep((s) => s + 1);
    }
  }, [currentValue, isLastStep, step]);

  const goBack = useCallback(() => {
    if (step > 0) {
      setDirection(-1);
      setStep((s) => s - 1);
    }
  }, [step]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      e.preventDefault();
      goNext();
    }
  }

  async function handleSubmit() {
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "success") {
    return (
      <div className="fixed inset-0 bg-brand-red flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center px-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="text-7xl sm:text-8xl mb-6"
          >
            🎉
          </motion.div>
          <h2 className="text-3xl sm:text-5xl font-bold text-white">
            You&apos;re in!
          </h2>
          <p className="mt-4 text-lg text-white/80 max-w-md mx-auto">
            Welcome to the Get the Check community. We&apos;ll be in touch soon.
          </p>
          <motion.a
            href="/"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 inline-block px-6 py-3 bg-white text-brand-red font-semibold rounded-lg hover:bg-white/90 transition-colors"
          >
            Back to Home
          </motion.a>
        </motion.div>
      </div>
    );
  }

  const variants = {
    enter: (d: number) => ({ y: d > 0 ? 80 : -80, opacity: 0 }),
    center: { y: 0, opacity: 1 },
    exit: (d: number) => ({ y: d > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <div className="fixed inset-0 bg-white flex flex-col">
      {/* Progress bar */}
      <div className="h-1 bg-gray-100">
        <motion.div
          className="h-full bg-brand-red"
          initial={{ width: 0 }}
          animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-8 py-4">
        <a
          href="/"
          className="font-heading text-sm font-bold uppercase tracking-widest text-brand-red"
        >
          GET THE CHECK
        </a>
        <span className="text-sm text-muted-foreground tabular-nums">
          {step + 1} of {totalSteps}
        </span>
      </div>

      {/* Question area */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-8">
        <div className="w-full max-w-xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-brand-red font-medium mb-2 text-sm">
                {current.number} →
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-foreground mb-8">
                {current.question}
              </h2>
              <input
                ref={inputRef}
                type={current.type}
                value={currentValue}
                onChange={(e) =>
                  setAnswers((a) => ({ ...a, [current.id]: e.target.value }))
                }
                onKeyDown={handleKeyDown}
                placeholder={current.placeholder}
                min={current.type === "number" ? 13 : undefined}
                max={current.type === "number" ? 120 : undefined}
                className="w-full bg-transparent border-0 border-b-2 border-gray-200 focus:border-brand-red focus:outline-none text-xl sm:text-2xl py-3 placeholder:text-gray-300 transition-colors"
                autoComplete="off"
              />

              {status === "error" && (
                <p className="mt-4 text-sm text-brand-red">{errorMsg}</p>
              )}

              <div className="mt-8 flex items-center gap-3">
                <button
                  onClick={goNext}
                  disabled={!currentValue.trim() || status === "loading"}
                  className="px-6 py-3 bg-brand-red text-white font-medium rounded-lg hover:bg-brand-deep-red transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {status === "loading"
                    ? "Submitting..."
                    : isLastStep
                      ? "Submit"
                      : "OK"}
                  {status !== "loading" && (
                    <span className="text-white/60 text-xs">
                      ✓
                    </span>
                  )}
                </button>
                <span className="text-xs text-muted-foreground hidden sm:block">
                  press <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs font-mono">Enter</kbd>
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation arrows */}
      <div className="flex items-center justify-end gap-2 px-4 sm:px-8 py-4">
        <button
          onClick={goBack}
          disabled={step === 0}
          className="w-9 h-9 flex items-center justify-center rounded bg-gray-100 hover:bg-gray-200 text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Previous question"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M5 15l7-7 7 7" />
          </svg>
        </button>
        <button
          onClick={goNext}
          disabled={!currentValue.trim()}
          className="w-9 h-9 flex items-center justify-center rounded bg-gray-100 hover:bg-gray-200 text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Next question"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
