import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillCategory from "@/components/ui/SkillCategory";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills and competencies in programming, data science, machine learning, and web development.",
};

export default function SkillsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        title="Skills"
        subtitle="Technologies and tools I work with"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => (
          <SkillCategory key={category.name} category={category} />
        ))}
      </div>
    </section>
  );
}
