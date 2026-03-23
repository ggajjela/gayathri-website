import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { socialLinks } from "@/data/social";

const iconMap: Record<string, React.ElementType> = {
  Github,
  Linkedin,
  Mail,
};

const sections = [
  {
    title: "About Me",
    description:
      "Learn about my background, education, and what drives my passion for data science and computer science.",
    href: "/about",
  },
  {
    title: "Projects",
    description:
      "Explore my technical projects spanning machine learning, web development, and data visualization.",
    href: "/projects",
  },
  {
    title: "Blog",
    description:
      "Read my thoughts on data science, programming, and lessons learned along the way.",
    href: "/blog",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[80vh] items-center justify-center px-6">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--color-primary)/0.08,transparent_70%)]" />
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
            Data Science &amp; Computer Science
          </p>
          <h1 className="text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Hi, I&apos;m{" "}
            <span className="text-primary">Gayathri</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
            Undergraduate student passionate about building intelligent systems
            and turning data into actionable insights.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
            >
              View Projects <ArrowRight size={16} />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium hover:bg-muted transition-colors"
            >
              Read My Blog
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-5">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <Link
                  key={link.platform}
                  href={link.href}
                  target={
                    link.href.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={link.platform}
                >
                  {Icon && <Icon size={22} />}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section Previews */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg"
            >
              <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                {section.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {section.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Explore <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
