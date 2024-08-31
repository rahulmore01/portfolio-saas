import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function ProjectCard({
  id,
  projectName,
  projectDesc,
  tags,
  githubLink,
  liveLink,
  demoVideoLink,
  likes,
  thumbnailLink,
  isPaid,
  oldPrice,
  newPrice,
  isCompleted,
}: {
  id: string;
  projectName: string;
  projectDesc: string;
  tags: string[];
  githubLink: string;
  liveLink: string;
  demoVideoLink: string;
  likes: number;
  thumbnailLink: string;
  isPaid: boolean; // Add the `?` if these fields are optional
  oldPrice: string;
  newPrice: string;
  isCompleted: boolean;
  publishingDate: Date;
}) {
  return (
    <Link href={`/cms/projects/${id}`}>
      <Card>
        <CardHeader>
          <img
            src={thumbnailLink}
            alt={`${projectName} thumbnail`}
            className="mb-2 h-auto w-full"
          />
          <CardTitle>{projectName}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="my-2 flex flex-wrap gap-2">
            <Badge>{isPaid ? "Paid" : "Free"}</Badge>
            <Badge>{isCompleted ? "Completed" : "Not Completed"}</Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
