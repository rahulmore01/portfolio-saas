import React from "react";
import TechStackCard from "../_components/tech-stack-card";
// const { data: techStackData } = useGetAllTechStacks();

const techStack = {
  favourite: [
    { techName: "Next.js", techImgLink: "https://path-to-icons/nextjs.svg" },
    { techName: "MongoDB", techImgLink: "https://path-to-icons/mongodb.svg" },
    { techName: "Node.js", techImgLink: "https://path-to-icons/nodejs.svg" },
  ],
  frontend: [
    { techName: "Next.js", techImgLink: "https://path-to-icons/nextjs.svg" },
    { techName: "React.js", techImgLink: "https://path-to-icons/reactjs.svg" },
    {
      techName: "Tailwind CSS",
      techImgLink: "https://path-to-icons/tailwindcss.svg",
    },
  ],
  backend: [
    { techName: "Node.js", techImgLink: "https://path-to-icons/nodejs.svg" },
    {
      techName: "Express.js",
      techImgLink: "https://path-to-icons/expressjs.svg",
    },
    { techName: "Supabase", techImgLink: "https://path-to-icons/supabase.svg" },
  ],
  database: [
    { techName: "MongoDB", techImgLink: "https://path-to-icons/mongodb.svg" },
    {
      techName: "PostgreSQL",
      techImgLink: "https://path-to-icons/postgresql.svg",
    },
  ],
  others: [
    { techName: "Git", techImgLink: "https://path-to-icons/git.svg" },
    { techName: "Docker", techImgLink: "https://path-to-icons/docker.svg" },
    { techName: "VSCode", techImgLink: "https://path-to-icons/vscode.svg" },
  ],
};

export default function TechStackPage() {
  return (
    <div className="p-6 bg-gray-100 rounded-lg shadow-md">
      <header className="mb-6">
        <h2 className="text-2xl font-bold">Tech Stack</h2>
        <h5 className="text-gray-600">
          Programming tech stack for building web apps that I use
        </h5>
      </header>
      <div className="flex flex-col">
        <TechStackCard title="Favourite" techArray={techStack.favourite} />
        <TechStackCard title="Frontend" techArray={techStack.frontend} />
        <TechStackCard title="Backend" techArray={techStack.backend} />
        <TechStackCard title="Database" techArray={techStack.database} />
        <TechStackCard title="Others" techArray={techStack.others} />
      </div>
    </div>
  );
}
