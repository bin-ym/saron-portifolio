"use client";

import { motion } from "framer-motion";
import { Experience } from "@/data/experience";

type ExperienceTimelineProps = {
  experiences: Experience[];
};

export default function ExperienceTimeline({
  experiences,
}: ExperienceTimelineProps) {
  return (
    <div className="relative space-y-12 border-l border-border pl-6">
      {experiences.map((exp, index) => (
        <motion.div
          key={exp.role + exp.company}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.05 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Timeline dot */}
          <span className="absolute -left-[10px] top-4 h-4 w-4 rounded-full border-4 border-background bg-primary" />

          {/* Card */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition">
            {/* Header */}
            <div className="flex flex-col gap-1">
              <h3 className="text-lg font-semibold leading-tight">
                {exp.role}
              </h3>
              <p className="text-sm text-muted-foreground">
                {exp.company} • {exp.duration}
              </p>
            </div>

            {/* Details */}
            {exp.details?.length > 0 && (
              <ul className="mt-4 space-y-1 text-sm text-foreground">
                {exp.details.map((d, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Achievements */}
            {exp.achievements?.length ? (
              <div className="mt-5">
                <h4 className="text-sm font-semibold text-foreground">
                  Achievements
                </h4>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {exp.achievements.map((a, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
