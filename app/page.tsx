import { Hero } from "@/components/hero";
import { Methodology } from "@/components/methodology";
import { TopicNav } from "@/components/topic-nav";
import { ComparisonSection } from "@/components/comparison-section";
import { Conclusion } from "@/components/conclusion";
import { topics } from "@/data/policy-data";

export default function Home() {
  return (
    <main>
      <Hero />
      <Methodology />
      <TopicNav />
      {topics.map((topic, i) => (
        <ComparisonSection key={topic.slug} topic={topic} index={i} />
      ))}
      <Conclusion />
    </main>
  );
}
