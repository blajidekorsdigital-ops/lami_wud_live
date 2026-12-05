"use client";
import React, { useEffect, useRef } from "react";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const Newsletter = () => {
  const ref = useRef(null);
//   const [email, setEmail] = useState("");
//   const [status, setStatus] = useState("idle"); // idle | loading | success | error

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

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!email.trim()) return;
//     try {
//       setStatus("loading");
//       // Plug in your API here, or pass an `onSubmit` prop
//       if (onSubmit) await onSubmit(email.trim());
//       setStatus("success");
//       setEmail("");
//     } catch {
//       setStatus("error");
//     }
//   };

  return (
    <section ref={ref} className="bg-[#F68B1F] py-16 w-full">
      <div className={wrapper}>
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-12 xl:gap-20 items-center">
          {/* Left */}
          <div>
            <span
              data-reveal
              className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Newsletter
            </span>

            <h2
              data-reveal
              style={{ "--d": "80ms" }}
              className="mt-5 text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-white"
            >
              Stay Updated with
              <span className="block">Interior Trends &amp; Product Insights</span>
            </h2>

            <p
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-6 max-w-[540px] text-sm sm:text-base font-normal leading-relaxed text-white/85"
            >
              Receive expert articles, product updates, design inspiration, and
              manufacturing news directly in your inbox. No spam — just valuable
              industry insights.
            </p>
          </div>

          {/* Form card */}
          {/* <div
            data-reveal
            style={{ "--d": "120ms" }}
            className="rounded-3xl border border-white/25 bg-white/15 p-6 sm:p-9 backdrop-blur-sm"
          >
            <p className="text-xl sm:text-2xl font-normal text-white">
              Subscribe to Our Newsletter
            </p>
            <p className="mt-3 text-sm text-white/80">
              Join 2,000+ architects, designers, and homeowners.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="min-w-0 flex-1 rounded-lg border border-white/30 bg-white/20 px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/60 focus:border-white"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="rounded-lg bg-white px-7 py-3.5 text-sm font-semibold tracking-wide text-[#F68B1F] whitespace-nowrap transition-colors duration-200 hover:bg-[#FEF0DC] disabled:opacity-70"
              >
                {status === "loading" ? "Subscribing..." : "Subscribe"}
              </button>
            </form>

            <p className="mt-4 text-xs text-white/70">
              {status === "success"
                ? "Thanks for subscribing!"
                : status === "error"
                  ? "Something went wrong. Please try again."
                  : "We respect your privacy. Unsubscribe at any time."}
            </p>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;