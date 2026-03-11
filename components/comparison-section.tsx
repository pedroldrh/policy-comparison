"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { MetricPill } from "@/components/metric-pill";
import type { Topic } from "@/data/policy-data";

function AdminColumn({
  label,
  data,
}: {
  label: string;
  data: Topic["biden"];
}) {
  return (
    <div className="flex-1">
      <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-stone-400">
        {label}
      </h4>
      <Accordion multiple className="w-full">
        <AccordionItem value="summary" className="border-stone-200">
          <AccordionTrigger className="text-sm font-medium text-stone-800 hover:no-underline">
            Policy Summary
          </AccordionTrigger>
          <AccordionContent className="text-sm leading-relaxed text-stone-600">
            {data.summary}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="mechanism" className="border-stone-200">
          <AccordionTrigger className="text-sm font-medium text-stone-800 hover:no-underline">
            Transmission Mechanism
          </AccordionTrigger>
          <AccordionContent className="text-sm leading-relaxed text-stone-600">
            {data.mechanism}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="helped" className="border-stone-200">
          <AccordionTrigger className="text-sm font-medium text-stone-800 hover:no-underline">
            Who Benefits
          </AccordionTrigger>
          <AccordionContent className="text-sm leading-relaxed text-stone-600">
            {data.helped}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="hurt" className="border-stone-200">
          <AccordionTrigger className="text-sm font-medium text-stone-800 hover:no-underline">
            Who&apos;s Hurt
          </AccordionTrigger>
          <AccordionContent className="text-sm leading-relaxed text-stone-600">
            {data.hurt}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function ComparisonSection({
  topic,
  index,
}: {
  topic: Topic;
  index: number;
}) {
  const isAlt = index % 2 === 1;

  return (
    <section
      id={topic.slug}
      className={`scroll-mt-8 px-6 py-24 ${isAlt ? "bg-stone-50/60" : "bg-white"}`}
    >
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-stone-400">
            Topic {index + 1} of 12
          </p>
          <h3 className="mb-3 text-2xl font-semibold text-stone-900 sm:text-3xl">
            {topic.title}
          </h3>
          <p className="max-w-3xl text-base leading-relaxed text-stone-500">
            {topic.summary}
          </p>
        </div>

        {/* Two-column comparison */}
        <div className="flex flex-col gap-8 md:flex-row md:gap-12">
          <AdminColumn label="Biden Administration (2021–2024)" data={topic.biden} />
          <div className="hidden md:block">
            <Separator orientation="vertical" className="h-full bg-stone-200" />
          </div>
          <Separator className="md:hidden bg-stone-200" />
          <AdminColumn label="Trump Administration (2025–)" data={topic.trump} />
        </div>

        {/* Evidence table */}
        <div className="mt-16">
          <h4 className="mb-6 text-sm font-semibold uppercase tracking-[0.15em] text-stone-400">
            Key Indicators
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-200">
                  <th className="pb-3 pr-4 text-left font-medium text-stone-500">
                    Indicator
                  </th>
                  <th className="pb-3 pr-4 text-left font-medium text-stone-500">
                    Biden (2021–2024)
                  </th>
                  <th className="pb-3 text-left font-medium text-stone-500">
                    Trump (2025–)
                  </th>
                </tr>
              </thead>
              <tbody>
                {topic.evidence.map((e) => (
                  <tr
                    key={e.indicator}
                    className="border-b border-stone-100 last:border-0"
                  >
                    <td className="py-3 pr-4 font-medium text-stone-700">
                      {e.indicator}
                    </td>
                    <td className="py-3 pr-4 text-stone-600">{e.biden}</td>
                    <td className="py-3 text-stone-600">{e.trump}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Confidence + Unresolved */}
        <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:gap-16">
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-stone-400">
              Causal Confidence
            </h4>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-stone-500">Biden:</span>
                <MetricPill level={topic.confidence.biden} />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-stone-500">Trump:</span>
                <MetricPill level={topic.confidence.trump} />
              </div>
            </div>
          </div>
          <div className="flex-1">
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-stone-400">
              What Remains Unresolved
            </h4>
            <p className="text-sm leading-relaxed text-stone-500">
              {topic.unresolved}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
