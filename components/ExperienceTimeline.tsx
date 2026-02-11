"use client";

import { motion } from "framer-motion";
import { Experience } from "@/data/experience"; // typed Experience data

type ExperienceTimelineProps = {
  experiences: Experience[];
};

export default function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  return (
    <div className="relative border-l-2 border-primary pl-6">
      {experiences.map((exp, index) => (
        <motion.div
          key={exp.role + exp.company}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          viewport={{ once: true }}
          className="mb-10 relative"
        >
          {/* Dot */}
          <div className="absolute -left-3 mt-1 h-6 w-6 rounded-full bg-primary" />
          
          {/* Role & Company */}
          <h3 className="text-lg font-semibold">{exp.role}</h3>
          <p className="text-muted-foreground">{exp.company} • {exp.duration}</p>
          
          {/* Details */}
          {exp.details && (
            <ul className="list-disc pl-5 mt-2 text-sm text-foreground">
              {exp.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          )}
        </motion.div>
      ))}
    </div>
  );
}