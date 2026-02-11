import SectionTitle from "@/components/SectionTitle";
import TimelineItem from "@/components/TimelineItem";
import { experience } from "@/data/experience";

export default function ExperiencePage() {
  return (
    <section className="container mx-auto px-4 py-16">
      <SectionTitle title="Experience" />

      <div className="space-y-10 border-l border-border pl-6">
        {experience.map((item) => (
          <TimelineItem key={item.role + item.company} item={item} />
        ))}
      </div>
    </section>
  );
}
