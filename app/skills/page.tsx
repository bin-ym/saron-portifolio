import SectionTitle from "@/components/SectionTitle";
import SkillBadge from "@/components/SkillBadge";
import { skills } from "@/data/skills";

export default function SkillsPage() {
  return (
    <section className="container mx-auto px-4 py-16">
      <SectionTitle title="Skills" />

      <div className="flex flex-wrap gap-3">
        {skills.map((skill: string) => (
          <SkillBadge key={skill} skill={skill} />
        ))}
      </div>
    </section>
  );
}
