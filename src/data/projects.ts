import { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Sentiment Analysis Pipeline",
    slug: "sentiment-analysis",
    description:
      "End-to-end NLP pipeline for analyzing customer reviews using NLTK and scikit-learn. Achieved 92% accuracy on the test set.",
    image: "/images/projects/placeholder.svg",
    tags: ["Python", "NLP", "scikit-learn", "NLTK"],
    githubUrl: "https://github.com/ggajjela/sentiment-analysis",
    featured: true,
    date: "2026-02-01",
  },
  {
    title: "Real-Time Data Dashboard",
    slug: "data-dashboard",
    description:
      "Interactive dashboard for visualizing streaming data using React and D3.js with WebSocket connections.",
    image: "/images/projects/placeholder.svg",
    tags: ["React", "D3.js", "WebSocket", "TypeScript"],
    githubUrl: "https://github.com/ggajjela/data-dashboard",
    liveUrl: "https://example.com",
    featured: true,
    date: "2026-01-15",
  },
  {
    title: "Image Classification with CNNs",
    slug: "image-classification",
    description:
      "Built and trained a convolutional neural network for classifying medical images with PyTorch.",
    image: "/images/projects/placeholder.svg",
    tags: ["Python", "PyTorch", "Computer Vision", "Deep Learning"],
    githubUrl: "https://github.com/ggajjela/image-classification",
    date: "2025-11-20",
  },
  {
    title: "SQL Query Optimizer",
    slug: "sql-optimizer",
    description:
      "A tool that analyzes and suggests optimizations for SQL queries using static analysis techniques.",
    image: "/images/projects/placeholder.svg",
    tags: ["Python", "SQL", "Algorithms", "Databases"],
    githubUrl: "https://github.com/ggajjela/sql-optimizer",
    date: "2025-09-10",
  },
];
