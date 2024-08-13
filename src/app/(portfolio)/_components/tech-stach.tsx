import React from "react";
import { Card, CardContent } from "@/components/ui/card"; // Assuming you have ShadCN components set up

const techStackData = [
  {
    imgLink:
      "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
    techStackName: "React",
  },
  {
    imgLink:
      "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg",
    techStackName: "Tailwind CSS",
  },
  {
    imgLink:
      "https://upload.wikimedia.org/wikipedia/commons/6/64/Nextjs-logo.svg",
    techStackName: "Next.js",
  },
  {
    imgLink:
      "https://upload.wikimedia.org/wikipedia/commons/9/96/Socket-io.svg",
    techStackName: "Socket.io",
  },
];

export default function TechStack() {
  return (
    <div className="w-full h-screen flex flex-col mx-auto">
      <div className="border-b pb-4">
        <h3 className="text-sm">Tech Stack I Use</h3>
        <p className="text-lg">
          Here are some of the technologies I use to build digital experiences.
        </p>
      </div>

      <div className="flex flex-col my-8">
        <h2 className="text-xl font-semibold">My Tech Stack</h2>
        <div className="grid grid-cols-4 gap-4 mt-4">
          <TechStackGrid />
        </div>
      </div>
    </div>
  );
}

function TechStackCard({
  imgLink,
  techStackName,
}: {
  imgLink: string;
  techStackName: string;
}) {
  return (
    <Card className="flex flex-col items-center p-4">
      <img src={imgLink} alt={techStackName} className="w-16 h-10" />
      <CardContent className="text-center mt-4">
        <p>{techStackName}</p>
      </CardContent>
    </Card>
  );
}

function TechStackGrid() {
  return (
    <div className="grid grid-cols-4 gap-4 h-full ">
      {techStackData.map((tech, index) => (
        <TechStackCard
          key={index}
          imgLink={tech.imgLink}
          techStackName={tech.techStackName}
        />
      ))}
    </div>
  );
}
