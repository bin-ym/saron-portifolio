import SectionTitle from "@/components/SectionTitle";
import { certificates } from "@/data/certificates";

export default function CertificatesPage() {
  return (
    <section className="container mx-auto px-4 py-16">
      <SectionTitle title="Certificates" />

      <div className="grid gap-6 sm:grid-cols-2">
        {certificates.map((cert, i) => (
          <div key={i} className="rounded-xl border border-border p-6">
            <h3 className="font-semibold">{cert.name}</h3>
            <p className="text-muted-foreground">{cert.date}</p>
          </div>
        ))}
      </div>
    </section>
  );
}