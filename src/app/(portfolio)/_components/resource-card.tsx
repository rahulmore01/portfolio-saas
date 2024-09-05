import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ImageSkeleton } from "../resources/_components/loading";

interface ResourceCardProps {
  categoryImg: string;
  categoryName: string;
  categoryId: string;
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  categoryImg,
  categoryName,
  categoryId,
}) => {
  return (
    <Link
      href={`/resources/${categoryId}`}
      className="flex w-full cursor-pointer flex-col items-center justify-center rounded-md border border-border p-4"
    >
      {categoryImg ? (
        <Image
          height={80}
          width={80}
          src={categoryImg}
          alt={categoryName}
          className="h-14 w-14 rounded-md object-cover"
        />
      ) : (
        <ImageSkeleton />
      )}

      <h6 className="mt-2 text-base font-semibold capitalize">
        {categoryName}
      </h6>
    </Link>
  );
};

export default ResourceCard;
