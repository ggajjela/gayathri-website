import * as icons from "lucide-react";
import SkillBadge from "./SkillBadge";
import { SkillCategory as SkillCategoryType } from "@/types";

export default function SkillCategory({
  category,
}: {
  category: SkillCategoryType;
}) {
  const Icon = (icons as unknown as Record<string, React.ElementType>)[category.icon];

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center gap-3 mb-4">
        {Icon && <Icon className="text-primary" size={22} />}
        <h3 className="text-lg font-semibold">{category.name}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <SkillBadge key={skill} name={skill} />
        ))}
      </div>
    </div>
  );
}
