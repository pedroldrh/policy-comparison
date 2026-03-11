"use client";

export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center px-6 py-32 text-center">
      <div className="mx-auto max-w-3xl">
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
          Nonpartisan Policy Analysis
        </p>
        <h1 className="mb-8 text-4xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-5xl md:text-6xl">
          How U.S. Economic Policy{" "}
          <span className="text-slate-500">Shapes the Economy</span>
        </h1>
        <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-stone-500 sm:text-xl">
          A side-by-side comparison of Biden and Trump administration economic
          policies — grounded in evidence, not rhetoric.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#topics"
            className="inline-flex h-12 items-center rounded-full bg-stone-900 px-8 text-sm font-medium text-white transition-colors hover:bg-stone-800"
          >
            Compare Policies
          </a>
          <a
            href="#inflation-prices"
            className="inline-flex h-12 items-center rounded-full border border-stone-200 px-8 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50"
          >
            View Indicators
          </a>
        </div>
      </div>
    </section>
  );
}
