import ButtonWithLink from "@/components/common/btn-with-link";
import TagsWithIcons from "@/components/common/tech-icons-for-tags";
import NumberTicker from "@/components/magicui/number-ticker";
import { formatDate } from "@/utils/functions/common/format-date";
import { Eye } from "lucide-react";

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
  const formattedDate = formatDate(publishingDate);
  return (
    <div className="flex flex-col items-start justify-center gap-2 rounded-[10px] border border-border p-4 font-mukta">
      <div className="flex w-full items-center justify-between text-primary-foreground opacity-80">
        <h6 className="text-sm font-thin">{formattedDate}</h6>
        <h6 className="flex items-center justify-center gap-1 text-sm font-thin">
          {views ? (
            <>
              <NumberTicker value={Number(views)} />

              <Eye className="h-4 w-4" />
            </>
          ) : (
            "No views available"
          )}
        </h6>
      </div>

      <div className="max-w-full space-y-2">
        <h1 className="text-md w-full overflow-hidden truncate text-ellipsis whitespace-nowrap font-bold leading-6 opacity-90">
          {title}
        </h1>
        <p className="line-clamp-3 font-mukta text-sm font-thin text-primary-foreground opacity-80 md:line-clamp-none">
          {description}
        </p>
      </div>
      <div className="mt-2 flex w-full items-center justify-between">
        <ButtonWithLink
          className="flex flex-row-reverse items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border bg-muted-foreground px-2 py-[6px] text-sm font-[500] text-primary"
          href={articleLink}
          btnText="Read More"
          newTab={true}
        />

        <TagsWithIcons tags={tags} />
      </div>
    </div>
  );
}
