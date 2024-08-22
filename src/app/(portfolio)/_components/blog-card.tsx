import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDate } from "@/utils/functions/common/format-date";
import Link from "next/link";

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
  const formattedDate = formatDate(publishingDate);

  return (
    <Link
      href={articleLink}
      className="flex flex-col items-start justify-center gap-2 rounded-[10px] border border-border p-4 font-mukta"
    >
      <div className="flex w-full items-center justify-between opacity-60">
        <h6 className="text-sm font-thin">{formattedDate}</h6>
        <h6 className="text-sm font-thin">
          {views ? `${views} Views` : "No views available"}
        </h6>
      </div>

      <div className="max-w-full space-y-2">
        <h1 className="text-md w-full overflow-hidden truncate text-ellipsis whitespace-nowrap font-bold leading-6 opacity-90">
          {title}
        </h1>
        <p className="font-mukta text-sm font-thin text-primary-foreground opacity-80">
          {description}
        </p>
      </div>

      <div className="flex gap-2">
        {tags.map((tag, index) => (
          <Badge
            className="text-vsm rounded-full bg-muted px-3 py-1 font-thin text-primary-foreground"
            key={index}
          >
            {tag}
          </Badge>
        ))}
      </div>
    </Link>
  );
}
