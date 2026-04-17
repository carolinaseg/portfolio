export type Project = {
  title: string;
  description: string;
  to: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Smart Accessible Search",
    description:
      "Semantic search with explainable results and accessibility-first UX.",
    to: "/projects/smart-search",
    tags: ["React", "AI", "UX", "Accessibility"],
  },
  {
    title: "Accessible AI Assistant UI",
    description:
      "AI interface focused on control, clarity and inclusive interaction.",
    to: "/projects/ai-assistant",
    tags: ["React", "TypeScript", "AI UX"],
  },
];