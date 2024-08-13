import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"; // Assuming you have ShadCN components set up

const recommendationsData = [
  {
    proofImgLink: "https://example.com/proof-img.png",
    name: "John Doe",
    position: "Software Engineer at Google",
    words:
      "Rahul is an exceptional developer with a keen eye for detail and a passion for coding.",
    image: "https://example.com/john-doe.jpg",
    time: "2024-08-10",
    socials: {
      twitter: "https://twitter.com/johndoe",
      linkedin: "https://linkedin.com/in/johndoe",
      youtube: "https://youtube.com/c/johndoe",
    },
  },
  {
    proofImgLink: "https://example.com/proof-img2.png",
    name: "Jane Smith",
    position: "Product Manager at Facebook",
    words:
      "Working with Rahul was a pleasure. He consistently delivered high-quality code.",
    image: "https://example.com/jane-smith.jpg",
    time: "2024-07-15",
    socials: {
      twitter: "https://twitter.com/janesmith",
      linkedin: "https://linkedin.com/in/janesmith",
      youtube: "https://youtube.com/c/janesmith",
    },
  },
];

export function Recommendations() {
  return (
    <div className="w-full h-screen flex flex-col mx-auto">
      <div className="border-b pb-4">
        <h3 className="text-sm">What People Say About Me</h3>
        <p className="text-lg">
          Here are some recommendations from people I've worked with.
        </p>
      </div>

      <div className="flex flex-col my-8">
        <h2 className="text-xl font-semibold">Recommendations</h2>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <RecommendationsGrid />
        </div>
      </div>
    </div>
  );
}

function RecommendationCard({
  proofImgLink,
  name,
  position,
  words,
  image,
  time,
  socials,
}: {
  proofImgLink: string;
  name: string;
  position: string;
  words: string;
  image: string;
  time: string;
  socials: {
    twitter: string;
    linkedin: string;
    youtube: string;
  };
}) {
  return (
    <Card>
      <CardHeader className="flex items-center">
        <img src={image} alt={name} className="w-12 h-12 rounded-full mr-4" />
        <div>
          <CardTitle>{name}</CardTitle>
          <CardDescription>{position}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <p>{words}</p>
        <img
          src={proofImgLink}
          alt="Proof"
          className="mt-4 w-full h-auto rounded-md"
        />
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div className="flex gap-2">
          <a href={socials.twitter} target="_blank" rel="noopener noreferrer">
            Twitter
          </a>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={socials.youtube} target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
        </div>
        <div>{time}</div>
      </CardFooter>
    </Card>
  );
}

function RecommendationsGrid() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {recommendationsData.map((recommendation, index) => (
        <RecommendationCard
          key={index}
          proofImgLink={recommendation.proofImgLink}
          name={recommendation.name}
          position={recommendation.position}
          words={recommendation.words}
          image={recommendation.image}
          time={recommendation.time}
          socials={recommendation.socials}
        />
      ))}
    </div>
  );
}
