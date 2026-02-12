import Image from "next/image";
import Link from "next/link";
import LuxurySection from "@/components/LuxurySection";
import Reveal from "@/components/Reveal";
import DownloadCVButton from "@/components/DownloadCVButton";

import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { skills } from "@/data/skills";
import { certificates } from "@/data/certificates";
import { voluntary } from "@/data/voluntary";

export default function HomePage() {
  return (
    <div className="container mx-auto px-6">
      {/* ================= HERO ================= */}
      <section className="relative py-10">
        {/* Background Gradient Blob */}
        <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/20 blur-[100px]" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <Reveal>
            <div>
              <h1 className="mt-2 mb-4 text-5xl md:text-6xl font-bold leading-[1.1]">
                Saron Tadesse
              </h1>
              <span className="inline-flex items-center rounded-full bg-primary/10 px-6 py-1.5 text-sm text-primary">
                Marketing Manager | Marketing & Communications Professional
              </span>

              <p className="mt-6 max-w-xl text-muted-foreground text-lg">
                Results-driven Project Manager and Marketing professional with
                over 4 years of experience across multimedia production, event
                management, public relations, account management, and digital
                marketing. Holds a Master’s degree in Business Leadership and a
                Bachelor’s degree in Marketing Management. Proven ability to
                lead cross-functional teams, manage client relationships,
                control budgets, and deliver creative and digital projects on
                time and within scope. Strong background in social media
                management, campaign execution, and stakeholder communication,
                with a passion for building impactful brands and delivering
                measurable results. In Addition to my experience, I have took
                several Training programs And I have volunteered in well-known
                organizations.
              </p>

              {/* Metrics */}
              <div className="mt-12 grid grid-cols-3 gap-8 text-sm">
                {[
                  ["4+", "Years Experience"],
                  ["20+", "Major Campaigns"],
                  ["10+", "Enterprise Clients"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <div className="text-2xl font-bold text-primary">
                      {value}
                    </div>
                    <div className="text-muted-foreground">{label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <DownloadCVButton />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="relative flex justify-center">
              <div className="absolute inset-0 rounded-[2.5rem] bg-primary/10 blur-3xl" />
              <Image
                src="/saron.jpg"
                alt="Saron Tadesse"
                width={400}
                height={400}
                priority
                className="relative rounded-[2.5rem] shadow-2xl"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= EDUCATION ================= */}
      <LuxurySection title="Education">
        <div className="grid gap-8 md:grid-cols-2">
          {education.map((e) => (
            <Reveal key={e.title}>
              <div className="group rounded-2xl border border-primary/20 p-7 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="text-lg font-semibold">{e.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {e.institution}
                </div>
                <div className="text-sm text-muted-foreground">
                  {e.duration}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </LuxurySection>

      {/* ================= EXPERIENCE PREVIEW ================= */}
      <LuxurySection
        title="Experience"
        subtitle="Selected leadership and management roles"
      >
        <div className="grid gap-8 md:grid-cols-2">
          {experience.slice(0, 3).map((e) => (
            <Reveal key={e.role + e.company}>
              <div className="group rounded-2xl border border-primary/20 p-7 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="text-lg font-semibold">{e.role}</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {e.company} • {e.duration}
                </div>

                <ul className="mt-4 space-y-1 text-sm">
                  {e.details.slice(0, 2).map((d, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/experience"
            className="inline-flex items-center rounded-xl bg-primary px-10 py-3 text-primary-foreground transition hover:opacity-90"
          >
            View Full Experience
          </Link>
        </div>
      </LuxurySection>

      {/* ================= SKILLS ================= */}
      <LuxurySection title="Core Expertise">
        <Reveal>
          <div className="flex flex-wrap gap-3">
            {skills.map((s) => (
              <span
                key={s}
                className="rounded-full border border-primary/30 px-5 py-2 text-sm transition hover:bg-primary/10"
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      </LuxurySection>

      {/* ================= CERTIFICATIONS ================= */}
      <LuxurySection title="Certifications">
        <div className="grid gap-8 sm:grid-cols-2">
          {certificates.map((c) => (
            <Reveal key={c.name}>
              <div className="rounded-2xl border border-primary/20 p-7 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="font-semibold">{c.name}</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {c.issuer}
                </div>
                <div className="text-sm text-muted-foreground">{c.date}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </LuxurySection>

      {/* ================= VOLUNTARY ================= */}
      <LuxurySection title="Leadership & Volunteering">
        <div className="grid gap-8 md:grid-cols-2">
          {voluntary.map((v) => (
            <Reveal key={v.organization}>
              <div className="rounded-2xl border border-primary/20 p-7 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="font-semibold">{v.organization}</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {v.name}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </LuxurySection>
    </div>
  );
}
