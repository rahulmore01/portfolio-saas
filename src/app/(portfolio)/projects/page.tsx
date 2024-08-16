import { CompletedProjectsGrid } from "../_components/projects-grid";

const completedProjectsData = [
  {
    projectName: "Portfolio Website",
    projectDesc:
      "A personal portfolio website to showcase my projects and skills.",
    tags: ["Next.js", "Tailwind CSS", "React", "JavaScript"],
    createdAt: "2024-07-15",
    demoVideoLink: "https://www.youtube.com/watch?v=portfolio_demo",
    githubLink: "https://github.com/username/portfolio-website",
    liveLink: "https://portfolio-username.vercel.app/",
    likes: 150,
    thumbnailLink: "https://via.placeholder.com/150", // Thumbnail link
    isCompleted: true,
  },
  {
    projectName: "Task Manager App",
    projectDesc:
      "A task management app with features like task creation, deadlines, and priority setting.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    createdAt: "2024-06-20",
    demoVideoLink: "https://www.youtube.com/watch?v=task_manager_demo",
    githubLink: "https://github.com/username/task-manager-app",
    liveLink: "https://taskmanager-username.vercel.app/",
    likes: 230,
    thumbnailLink: "https://via.placeholder.com/150", // Thumbnail link
    isCompleted: true,
  },
  {
    projectName: "Portfolio Website",
    projectDesc:
      "A personal portfolio website to showcase my projects and skills.",
    tags: ["Next.js", "Tailwind CSS", "React", "JavaScript"],
    createdAt: "2024-07-15",
    demoVideoLink: "https://www.youtube.com/watch?v=portfolio_demo",
    githubLink: "https://github.com/username/portfolio-website",
    liveLink: "https://portfolio-username.vercel.app/",
    likes: 150,
    thumbnailLink: "https://via.placeholder.com/150", // Thumbnail link
    isCompleted: true,
  },
  {
    projectName: "Task Manager App",
    projectDesc:
      "A task management app with features like task creation, deadlines, and priority setting.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    createdAt: "2024-06-20",
    demoVideoLink: "https://www.youtube.com/watch?v=task_manager_demo",
    githubLink: "https://github.com/username/task-manager-app",
    liveLink: "https://taskmanager-username.vercel.app/",
    likes: 230,
    thumbnailLink: "https://via.placeholder.com/150", // Thumbnail link
    isCompleted: true,
  },
];

export default function CompletedProjectsPage() {
  return (
    <section className="w-full max-w-[600px]">
      <CompletedProjectsGrid completedProjectsData={completedProjectsData} />
    </section>
  );
}
