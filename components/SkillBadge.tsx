"use client";

type SkillBadgeProps = {
  skill: string;
};

export default function SkillBadge({ skill }: SkillBadgeProps) {
  return (
    <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
      {skill}
    </span>
  );
}
