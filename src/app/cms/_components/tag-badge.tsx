import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

type TagBadgeProps = {
  tag: string;
  onRemove: () => void;
};

const TagBadge: React.FC<TagBadgeProps> = ({ tag, onRemove }) => {
  return (
    <Badge
      variant="secondary"
      className="flex justify-center gap-1 items-center"
    >
      {tag}
      <X
        size={16}
        color="red"
        onClick={onRemove}
        style={{ cursor: "pointer" }}
      />
    </Badge>
  );
};

export default TagBadge;
