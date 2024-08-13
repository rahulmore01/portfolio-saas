import {
  CompletedProjectsGrid,
  PremiumProjectsGrid,
} from "../_components/projects-grid";

const premiumProjectsData = [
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
    paid: true,
    oldPrice: 100,
    newPrice: 49,
  },
];

export default function CompletedProjectsPage() {
  return (
    <section className="w-full max-w-[600px]">
      <PremiumProjectsGrid premiumProjectsData={premiumProjectsData} />
    </section>
  );
}
