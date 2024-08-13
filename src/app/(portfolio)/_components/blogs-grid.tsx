import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface BlogsData {
  title: string;
  description: string;
  tags: string[];
  views: number;
  publishingDate: string;
}

export default function BlogsGrid({ blogsData }: { blogsData: BlogsData[] }) {
  return (
    <div className="w-full h-screen flex flex-col mx-auto">
      <div className="border-b pb-4">
        <h3 className="text-sm text-red-400">Welcome to my Blog</h3>
        <p className="text-lg">
          I share my thoughts and experiences on web development, design, and
          more.
        </p>
      </div>

      <div className="w-full grid grid-cols-1 gap-4">
        {blogsData.map((blog, index) => (
          <BlogCard
            key={index}
            title={blog.title}
            description={blog.description}
            tags={blog.tags}
            views={blog.views}
            publishingDate={blog.publishingDate}
          />
        ))}
      </div>
    </div>
  );
}

function BlogCard({
  title,
  description,
  tags,
  views,
  publishingDate,
}: {
  title: string;
  description: string;
  tags: string[];
  views: number;
  publishingDate: string;
}) {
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
        <div>{views} Views</div>
        <div>{publishingDate}</div>
      </CardFooter>
    </Card>
  );
}
