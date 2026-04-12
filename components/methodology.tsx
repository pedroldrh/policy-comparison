import { Card, CardContent } from "@/components/ui/card";

const principles = [
  {
    title: "Policy, Not Rhetoric",
    description:
      "We compare what each administration actually did — legislation signed, executive orders issued, tariffs imposed — not campaign promises or talking points.",
  },
  {
    title: "Mechanism Before Judgment",
    description:
      "For each policy area, we trace the transmission mechanism from policy to economic outcome before evaluating who benefited and who was hurt.",
  },
  {
    title: "Uncertainty Acknowledged",
    description:
      "Economics is complex. We explicitly flag what remains unresolved or contested among experts rather than presenting conclusions as settled fact.",
  },
];

export function Methodology() {
  return (
    <section className="bg-stone-50/60 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 text-center text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
          Our Approach
        </h2>
        <p className="mx-auto mb-16 max-w-2xl text-center text-lg text-stone-600">
          This analysis is built on three principles designed to cut through
          partisan noise.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {principles.map((p) => (
            <Card
              key={p.title}
              className="border-stone-200 bg-white shadow-none"
            >
              <CardContent className="pt-6">
                <h3 className="mb-3 text-base font-semibold text-stone-900">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-stone-500">
                  {p.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
