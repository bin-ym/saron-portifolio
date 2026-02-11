import SectionTitle from "@/components/SectionTitle";
import { education } from "@/data/education";

export default function EducationPage() {
  return (
    <section className="container mx-auto px-4 py-16">
      <SectionTitle title="Education" />

      <div className="space-y-6">
        {education.map((item, i) => (
          <div key={i} className="rounded-xl border border-border p-6">
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-muted-foreground">
              {item.institution} • {item.duration}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}