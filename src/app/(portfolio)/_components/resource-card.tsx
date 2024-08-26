import Link from "next/link";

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
      className="flex cursor-pointer flex-col rounded-md border p-4 transition hover:bg-gray-100"
    >
      <img
        src={categoryImg}
        alt={categoryName}
        className="h-32 w-full rounded-md object-cover"
      />
      <h6 className="mt-2 text-lg font-semibold">{categoryName}</h6>
    </Link>
  );
};

export default ResourceCard;
