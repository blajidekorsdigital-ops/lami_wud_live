
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const steps = [
  {
    key: "use",
    label: "Where will it be used?",
    short: "Usage",
    options: ["Residential", "Office", "Commercial", "Education"],
  },
  {
    key: "application",
    label: "What are you making?",
    short: "Application",
    options: [
      "Kitchen",
      "Wardrobe",
      "TV Unit",
      "Workstation",
      "Storage",
      "Other",
    ],
  },
  {
    key: "board",
    label: "Choose Your Board",
    short: "Board",
    options: ["MDF", "Particle Board", "HMR"],
  },
];

const BoardFinder = () => {
  const ref = useRef(null);

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    const els = ref.current?.querySelectorAll("[data-reveal]");

    if (!els?.length) return;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );

    els.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  const done = step >= steps.length;
  const current = steps[step];

  const choose = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [current.key]: value,
    }));

    setStep((prev) => prev + 1);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  const query = new URLSearchParams(answers).toString();

  return (
    <section ref={ref} className="bg-white py-16 w-full">
      <div className={wrapper}>
        {/* Heading */}
        <div className="mx-auto max-w-[700px] text-center">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            Find the Right{" "}
            <span className="text-[#F68B1F]">
              Board for Your Project
            </span>
          </h2>

          <p
            data-reveal
            style={{ "--d": "80ms" }}
            className="mx-auto mt-5 max-w-[480px] text-sm sm:text-base font-normal leading-relaxed text-[#00000080]"
          >
            Not sure which board to choose?
            <span className="block mt-2">
              Answer a few simple questions to find the LAMIWUD option
              suited to your application.
            </span>
          </p>
        </div>

        {/* Stepper */}
        <div
          data-reveal
          style={{ "--d": "120ms" }}
          className="mx-auto mt-10 max-w-[760px]"
        >
          <ol className="grid grid-cols-3">
            {steps.map((s, i) => {
              const isActive = i === step;
              const isDone = i < step;

              return (
                <li
                  key={s.key}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Connecting Line */}
                  {i < steps.length - 1 && (
                    <span
                      className={`absolute left-1/2 top-4 h-px w-full ${
                        isDone
                          ? "bg-[#F68B1F]"
                          : "bg-[#E9E4DF]"
                      }`}
                    />
                  )}

                  {/* Step Number */}
                  <button
                    type="button"
                    disabled={!isDone}
                    onClick={() => setStep(i)}
                    aria-label={s.label}
                    className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border text-xs font-medium transition-colors duration-300 ${
                      isActive || isDone
                        ? "border-[#F68B1F] bg-[#F68B1F] text-white"
                        : "border-[#E9E4DF] bg-white text-[#00000066]"
                    } ${
                      isDone
                        ? "cursor-pointer"
                        : "cursor-default"
                    }`}
                  >
                    {i + 1}
                  </button>

                  {/* Step Label */}
                  <span
                    className={`mt-2 px-1 text-[10px] sm:text-xs font-semibold leading-tight ${
                      isActive
                        ? "text-[#F68B1F]"
                        : "text-[#00000099]"
                    }`}
                  >
                    <span className="sm:hidden">{s.short}</span>

                    <span className="hidden sm:inline">
                      {s.label}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Main Card */}
        <div
          data-reveal
          style={{ "--d": "200ms" }}
          className="mx-auto mt-10 max-w-[830px] rounded-3xl border border-[#E9E4DF] bg-[#F7F5F1] p-6 sm:p-10"
        >
          {!done ? (
            <div
              key={step}
              className="animate-[fadeUp_0.4s_ease]"
            >
              {/* Question */}
              <p className="text-xl sm:text-2xl font-normal text-[#222222]">
                {current.label}
              </p>

              {/* Options */}
              <div className="mt-6 flex flex-wrap gap-3">
                {current.options.map((option) => {
                  const selected =
                    answers[current.key] === option;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => choose(option)}
                      className={`rounded-lg border px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                        selected
                          ? "border-[#F68B1F] bg-[#F68B1F] text-white"
                          : "border-[#E9E4DF] bg-white text-[#222222] hover:border-[#F68B1F] hover:text-[#F68B1F]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {/* Back Button */}
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="mt-8 text-xs font-medium text-[#00000099] hover:text-[#F68B1F] transition-colors"
                >
                  ← Back
                </button>
              )}
            </div>
          ) : (
            /* Result */
            <div className="animate-[fadeUp_0.4s_ease]">
              <p className="text-xl sm:text-2xl font-normal text-[#222222]">
                Your Board Selection
              </p>

              <p className="mt-2 text-sm leading-relaxed text-[#00000080]">
                Based on your application, here are the options
                you selected.
              </p>

              {/* Selected Answers */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {steps.map((s) => (
                  <div
                    key={s.key}
                    className="rounded-xl border border-[#E9E4DF] bg-white px-4 py-3.5"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-[#F68B1F]">
                      {s.short}
                    </p>

                    <p className="mt-1 text-sm font-medium text-[#222222]">
                      {answers[s.key]}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <Link
                  href={`/products?${query}`}
                  className="inline-flex items-center justify-center bg-[#F68B1F]/90 hover:bg-[#F68B1F] text-white text-sm font-medium tracking-wide px-7 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
                >
                  Find My Board →
                </Link>

                <button
                  type="button"
                  onClick={reset}
                  className="text-xs font-medium text-[#00000099] hover:text-[#F68B1F] transition-colors sm:ml-2"
                >
                  Start Over
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BoardFinder;