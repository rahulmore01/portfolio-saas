import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"; // Assuming you have ShadCN components set up
import { Badge } from "@/components/ui/badge"; // ShadCN badge component

export default function ProjectCard({
  projectName,
  projectDesc,
  tags,
  githubLink,
  liveLink,
  demoVideoLink,
  likes,
  thumbnailLink,
  paid,
  oldPrice,
  newPrice,
  isCompleted,
}: {
  projectName: string;
  projectDesc: string;
  tags: string[];
  githubLink: string;
  liveLink: string;
  demoVideoLink: string;
  likes: number;
  thumbnailLink: string;
  paid?: boolean; // Add the `?` if these fields are optional
  oldPrice?: number;
  newPrice?: number;
  isCompleted: boolean;
  // publishingDate: string;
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
        <div>
          {paid && (
            <div>
              <button>By now</button>
              <p>{oldPrice}</p>
              <p>{newPrice}</p>
            </div>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
