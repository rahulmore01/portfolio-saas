import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function BlogCard({
  id,
  title,
  description,
  tags,
  views,
  articleLink,
  publishingDate,
  isPublished,
}: {
  id: string;
  title: string;
  description: string;
  tags: string[];
  views?: string;
  articleLink: string;
  publishingDate: Date;
  isPublished: boolean;
}) {
  // Format the publishing date manually
  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    return date.toLocaleDateString("en-US", options);
  };

  const formattedDate = formatDate(publishingDate);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2 my-2">
          {tags.map((tag, index) => (
            <Badge key={index}>{tag}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div>{views ? `${views} Views` : "No views available"}</div>
        <div>{formattedDate}</div>
      </CardFooter>
    </Card>
  );
}
