import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Data Science and Computer Science projects showcasing machine learning, web development, and data visualization.",
};

export default function ProjectsPage() {
  const sorted = [...projects].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        title="Projects"
        subtitle="A collection of my work in data science, machine learning, and software engineering"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
