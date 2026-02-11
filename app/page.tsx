import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import TimelineItem, { TimelineItemType } from "@/components/TimelineItem";
import SkillBadge from "@/components/SkillBadge";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import DownloadCVButton from "@/components/DownloadCVButton";

import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { certificates } from "@/data/certificates";
import { skills } from "@/data/skills";
import { voluntary } from "@/data/voluntary";

export default function HomePage() {
  return (
    <div className="space-y-20 container mx-auto px-4 py-16">
      {/* Hero */}
      <section className="grid grid-cols-1 gap-10 md:grid-cols-2 items-center">
        <div>
          <h1 className="text-4xl font-bold">Saron Tadesse</h1>
          <p className="mt-2 text-muted-foreground">
            Marketing Manager | Marketing & Communications Professional
          </p>
          <p className="mt-6 max-w-xl">
            Results-driven Project Manager and Marketing professional with over
            4 years of experience across multimedia production, event
            management, public relations, account management, and digital
            marketing. Holds a Master’s degree in Business Leadership and a
            Bachelor’s degree in Marketing Management. Proven ability to lead
            cross-functional teams, manage client relationships, control
            budgets, and deliver creative and digital projects on time and
            within scope. Strong background in social media management, campaign
            execution, and stakeholder communication, with a passion for
            building impactful brands and delivering measurable results. In
            Addition to my experience I have took several Training programs And
            I have volunteered in well known organizations
          </p>
          <div className="mt-8">
            <DownloadCVButton />
          </div>
        </div>
        <div className="flex justify-center">
          <Image
            src="/Saron.jpg"
            alt="Saron profile picture"
            width={320}
            height={320}
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>

      {/* Education */}
      <section>
        <SectionTitle title="Education" />
        <div className="space-y-4">
          {education.map((item) => (
            <TimelineItem
              key={item.title}
              item={item as TimelineItemType} // explicitly type
            />
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <SectionTitle title="Skills" />
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <SkillBadge key={skill} skill={skill} />
          ))}
        </div>
      </section>

      {/* Experience */}
      <section>
        <SectionTitle title="Experience" />
        <div className="space-y-4">
          {experience.slice(0, 3).map((item) => (
            <TimelineItem
              key={item.role + item.company}
              item={item as TimelineItemType} // cast to TimelineItemType
            />
          ))}
        </div>

        {/* More Button */}
        <div className="mt-4 text-center">
          <a
            href="/experience"
            className="inline-block rounded-lg bg-primary px-6 py-2 text-white hover:opacity-90 transition"
          >
            See More Experience
          </a>
        </div>
      </section>
      {/* Certificates */}
      <section>
        <SectionTitle title="Certificates" />
        <div className="grid gap-4 sm:grid-cols-2">
          {certificates.map((item) => (
            <div
              key={item.name}
              className="rounded-lg border border-primary/30 p-4 hover:shadow-md transition"
            >
              <div className="text-base font-semibold">{item.name}</div>
              <div className="text-sm text-muted-foreground">{item.issuer}</div>
              <div className="text-sm text-muted-foreground">{item.date}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Voluntary */}
      <section>
        <SectionTitle title="Voluntary Work" />
        <div className="space-y-4">
          {voluntary.map((item) => (
            <div
              key={item.organization}
              className="border-l-2 border-primary pl-4"
            >
              {/* Organization */}
              <div className="text-base font-semibold">{item.organization}</div>
              {/* Name / Role */}
              <div className="text-sm text-muted-foreground mt-1">
                {item.name}
              </div>
              {/* Optional Details */}
              {item.details && (
                <ul className="list-disc pl-5 mt-1 text-sm text-foreground">
                  {item.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
