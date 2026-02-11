import SectionTitle from "@/components/SectionTitle";
import { voluntary } from "@/data/voluntary";

export default function VoluntaryPage() {
  return (
    <section className="container mx-auto px-4 py-16">
      <SectionTitle title="Voluntary Work" />

      <div className="space-y-6">
        {voluntary.map((item, i) => (
          <div key={i} className="rounded-xl border border-border p-6">
            <h3 className="font-semibold">{item.name}</h3>
            <p className="text-muted-foreground">{item.duration}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
