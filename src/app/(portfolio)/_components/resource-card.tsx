import { useRouter } from "next/navigation";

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
  const router = useRouter();

  const handleResourceCardClick = () => {
    router.push(`/resources/${categoryId}`);
  };

  return (
    <div
      onClick={handleResourceCardClick}
      className="flex flex-col cursor-pointer p-4 border rounded-md hover:bg-gray-100 transition"
    >
      <img
        src={categoryImg}
        alt={categoryName}
        className="w-full h-32 object-cover rounded-md"
      />
      <h6 className="text-lg font-semibold mt-2">{categoryName}</h6>
    </div>
  );
};

export default ResourceCard;
