import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import { GraduationCap, Briefcase, Download } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Gayathri — undergraduate student in Data Science and Computer Science.",
};

const education = {
  university: "Your University",
  degree: "B.S. in Data Science & Computer Science",
  graduation: "Expected May 2027",
  coursework: [
    "Machine Learning",
    "Algorithms & Data Structures",
    "Statistical Modeling",
    "Database Systems",
    "Computer Vision",
    "Natural Language Processing",
  ],
};

const experience = [
  {
    role: "Data Science Intern",
    company: "Tech Company",
    period: "Summer 2025",
    description:
      "Built predictive models and data pipelines for customer analytics. Improved model accuracy by 15% through feature engineering.",
  },
  {
    role: "Research Assistant",
    company: "University ML Lab",
    period: "2024 - Present",
    description:
      "Contributing to research on deep learning applications in healthcare. Co-authored a paper on medical image segmentation.",
  },
  {
    role: "Teaching Assistant",
    company: "Intro to Data Science",
    period: "Fall 2024",
    description:
      "Led weekly lab sessions for 60+ students. Created supplementary materials on Python, pandas, and data visualization.",
  },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading
        title="About Me"
        subtitle="A little about who I am and what I do"
      />

      {/* Intro */}
      <div className="prose dark:prose-invert max-w-none mb-16">
        <p className="text-lg leading-relaxed text-muted-foreground">
          I&apos;m an undergraduate student pursuing a dual major in Data Science
          and Computer Science. I&apos;m passionate about leveraging data and
          technology to solve real-world problems. My interests span machine
          learning, data visualization, and full-stack development.
        </p>
        <p className="text-lg leading-relaxed text-muted-foreground">
          When I&apos;m not coding, you&apos;ll find me participating in
          hackathons, contributing to open-source projects, or exploring new
          datasets for fun.
        </p>
      </div>

      {/* Education */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <GraduationCap className="text-primary" size={24} />
          <h3 className="text-2xl font-bold">Education</h3>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h4 className="text-lg font-semibold">{education.university}</h4>
          <p className="text-muted-foreground">{education.degree}</p>
          <p className="text-sm text-muted-foreground">
            {education.graduation}
          </p>
          <div className="mt-4">
            <p className="text-sm font-medium mb-2">Relevant Coursework:</p>
            <div className="flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Experience */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <Briefcase className="text-primary" size={24} />
          <h3 className="text-2xl font-bold">Experience</h3>
        </div>
        <div className="space-y-6">
          {experience.map((exp, i) => (
            <div
              key={i}
              className="relative rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h4 className="text-lg font-semibold">{exp.role}</h4>
                <span className="text-sm text-muted-foreground">
                  {exp.period}
                </span>
              </div>
              <p className="text-primary text-sm font-medium">{exp.company}</p>
              <p className="mt-2 text-muted-foreground">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Resume Download */}
      <div className="text-center">
        <a
          href="/resume.pdf"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
        >
          <Download size={16} />
          Download Resume
        </a>
      </div>
    </section>
  );
}
