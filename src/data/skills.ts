import { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    name: "Programming Languages",
    icon: "Code2",
    skills: ["Python", "R", "Java", "C++", "TypeScript", "SQL"],
  },
  {
    name: "Data Science & ML",
    icon: "BrainCircuit",
    skills: [
      "pandas",
      "NumPy",
      "scikit-learn",
      "TensorFlow",
      "PyTorch",
      "Matplotlib",
      "Jupyter",
    ],
  },
  {
    name: "Web Development",
    icon: "Globe",
    skills: ["React", "Next.js", "Node.js", "HTML/CSS", "Tailwind CSS"],
  },
  {
    name: "Databases & Cloud",
    icon: "Database",
    skills: ["PostgreSQL", "MongoDB", "AWS", "GCP"],
  },
  {
    name: "Tools & Platforms",
    icon: "Wrench",
    skills: ["Git", "Docker", "Linux", "VS Code", "LaTeX"],
  },
  {
    name: "Concepts",
    icon: "Lightbulb",
    skills: [
      "Statistical Modeling",
      "Data Visualization",
      "Algorithms & Data Structures",
      "NLP",
      "Computer Vision",
    ],
  },
];
