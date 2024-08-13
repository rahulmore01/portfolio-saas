import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"; // Assuming you have ShadCN components set up
import { Badge } from "@/components/ui/badge"; // ShadCN badge component

const currentProjectsData = [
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
  },
];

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
  },
  {
    projectName: "E-commerce Platform",
    projectDesc:
      "An e-commerce platform with user authentication, product listings, and a shopping cart.",
    tags: ["React", "Redux", "Node.js", "Express", "MongoDB"],
    createdAt: "2024-05-10",
    demoVideoLink: "https://www.youtube.com/watch?v=ecommerce_demo",
    githubLink: "https://github.com/username/ecommerce-platform",
    liveLink: "https://ecommerce-username.vercel.app/",
    likes: 320,
    thumbnailLink: "https://via.placeholder.com/150", // Thumbnail link
  },
  {
    projectName: "Blog Platform",
    projectDesc:
      "A blogging platform where users can create, edit, and delete posts, with a markdown editor.",
    tags: ["Next.js", "Markdown", "Tailwind CSS", "Firebase"],
    createdAt: "2024-04-01",
    demoVideoLink: "https://www.youtube.com/watch?v=blog_demo",
    githubLink: "https://github.com/username/blog-platform",
    liveLink: "https://blog-username.vercel.app/",
    likes: 280,
    thumbnailLink: "https://via.placeholder.com/150", // Thumbnail link
  },
];

function ProjectCard({
  projectName,
  projectDesc,
  tags,
  githubLink,
  liveLink,
  demoVideoLink,
  likes,
  thumbnailLink,
}: {
  projectName: string;
  projectDesc: string;
  tags: string[];
  githubLink: string;
  liveLink: string;
  demoVideoLink: string;
  likes: number;
  thumbnailLink: string;
}) {
  return (
    <Card>
      <CardHeader>
        <img
          src={thumbnailLink}
          alt={`${projectName} thumbnail`}
          className="w-full h-auto mb-2"
        />
        <CardTitle>{projectName}</CardTitle>
        <CardDescription>{projectDesc}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2 my-2">
          {tags.map((tag, index) => (
            <Badge key={index}>{tag}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div className="flex gap-2">
          <a href={githubLink} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={liveLink} target="_blank" rel="noopener noreferrer">
            Live
          </a>
          <a href={demoVideoLink} target="_blank" rel="noopener noreferrer">
            Demo
          </a>
        </div>
        <div>{likes} Likes</div>
      </CardFooter>
    </Card>
  );
}

export function CurrentProjectsGrid() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {currentProjectsData.map((project, index) => (
        <ProjectCard
          key={index}
          projectName={project.projectName}
          projectDesc={project.projectDesc}
          tags={project.tags}
          githubLink={project.githubLink}
          liveLink={project.liveLink}
          demoVideoLink={project.demoVideoLink}
          likes={project.likes}
          thumbnailLink={project.thumbnailLink}
        />
      ))}
    </div>
  );
}
export function CompletedProjectsGrid() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {completedProjectsData.map((project, index) => (
        <ProjectCard
          key={index}
          projectName={project.projectName}
          projectDesc={project.projectDesc}
          tags={project.tags}
          githubLink={project.githubLink}
          liveLink={project.liveLink}
          demoVideoLink={project.demoVideoLink}
          likes={project.likes}
          thumbnailLink={project.thumbnailLink}
        />
      ))}
    </div>
  );
}
