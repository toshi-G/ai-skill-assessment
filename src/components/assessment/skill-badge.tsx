"use client";

import { Badge } from "@/components/ui/badge";
import { SKILL_LEVEL_LABELS } from "@/lib/questions";

interface SkillBadgeProps {
  level: string;
}

export function SkillBadge({ level }: SkillBadgeProps) {
  const getColorClass = (level: string): string => {
    switch (level) {
      case "expert":
        return "bg-purple-100 text-purple-700 hover:bg-purple-100";
      case "advanced":
        return "bg-indigo-100 text-indigo-700 hover:bg-indigo-100";
      case "intermediate":
        return "bg-emerald-100 text-emerald-700 hover:bg-emerald-100";
      case "beginner":
        return "bg-amber-100 text-amber-700 hover:bg-amber-100";
      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-100";
    }
  };

  const label = SKILL_LEVEL_LABELS[level as keyof typeof SKILL_LEVEL_LABELS] || level;

  return (
    <Badge className={getColorClass(level)}>
      {label}
    </Badge>
  );
}
