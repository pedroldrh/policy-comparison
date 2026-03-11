"use client";

import { Card, CardContent } from "@/components/ui/card";
import { MetricPill } from "@/components/metric-pill";
import { topics } from "@/data/policy-data";

export function TopicNav() {
  return (
    <section id="topics" className="scroll-mt-8 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 text-center text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
          12 Policy Areas
        </h2>
        <p className="mx-auto mb-16 max-w-2xl text-center text-lg text-stone-600">
          Select a topic to jump to the full side-by-side comparison.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <a key={topic.slug} href={`#${topic.slug}`} className="group block">
              <Card className="h-full border-stone-200 bg-white shadow-none transition-all group-hover:border-stone-300 group-hover:shadow-sm">
                <CardContent className="flex h-full flex-col justify-between pt-5 pb-5">
                  <div>
                    <h3 className="mb-2 text-sm font-semibold text-stone-900 group-hover:text-slate-600 transition-colors">
                      {topic.title}
                    </h3>
                    <p className="mb-4 text-xs leading-relaxed text-stone-500 line-clamp-3">
                      {topic.summary}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <MetricPill level={topic.confidence.biden} />
                    <MetricPill level={topic.confidence.trump} />
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
