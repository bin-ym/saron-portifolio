import Reveal from "./Reveal";

export default function LuxurySection({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-20">
      <Reveal>
        <h2 className="relative inline-block text-3xl font-semibold">
          {title}
          <span className="absolute -bottom-2 left-0 h-1 w-1/3 rounded-full bg-gradient-to-r from-primary to-transparent" />
        </h2>
        {subtitle && (
          <p className="mt-2 text-muted-foreground max-w-xl">{subtitle}</p>
        )}
      </Reveal>

      <div className="mt-10">{children}</div>
    </section>
  );
}
