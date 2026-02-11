"use client";

export type TimelineItemType = {
  title?: string; // For Education
  institution?: string; // For Education
  role?: string; // For Experience
  company?: string; // For Experience
  duration: string;
  details?: string[];
  achievements?: string[];
};

type TimelineItemProps = {
  item: TimelineItemType;
};

export default function TimelineItem({ item }: TimelineItemProps) {
  return (
    <div className="border-l-2 border-primary pl-4">
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>{item.title || item.role}</span>
        <span>{item.duration}</span>
      </div>
      <div className="text-base font-semibold">
        {item.institution || item.company}
      </div>

      {/* Details */}
      {item.details && (
        <ul className="list-disc pl-5 mt-2 text-sm text-foreground">
          {item.details.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
      )}

      {/* Achievements */}
      {item.achievements && item.achievements.length > 0 && (
        <div className="mt-2">
          <h4 className="text-sm font-semibold">Achievements</h4>
          <ul className="list-decimal pl-5 mt-1 text-sm text-foreground">
            {item.achievements.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
