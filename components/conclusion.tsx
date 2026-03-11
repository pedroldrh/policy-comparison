import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { conclusions } from "@/data/policy-data";

export function Conclusion() {
  return (
    <section className="bg-stone-900 px-6 py-24 text-white">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 text-center text-sm font-medium uppercase tracking-[0.2em] text-stone-400">
          Conclusions
        </h2>
        <p className="mx-auto mb-16 max-w-2xl text-center text-lg text-stone-300">
          What the evidence supports, what&apos;s still debated, and what context
          matters most.
        </p>
        <div className="grid gap-8 md:grid-cols-3">
          {conclusions.map((c) => (
            <Card
              key={c.title}
              className="border-stone-700 bg-stone-800/50 shadow-none"
            >
              <CardHeader>
                <CardTitle className="text-base font-semibold text-stone-100">
                  {c.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {c.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-2 text-sm leading-relaxed text-stone-400"
                    >
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-stone-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-20 text-center">
          <p className="text-xs text-stone-500">
            Analysis based on publicly available data, CBO projections, Federal
            Reserve studies, and nonpartisan policy research. Content translated
            and adapted from an original Spanish-language research report.
          </p>
        </div>
      </div>
    </section>
  );
}
