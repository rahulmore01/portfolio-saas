import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface CustomCursorProps {
  isVisible: boolean;
  projectName: string;
}

const CustomCursor: React.FC<CustomCursorProps> = ({
  isVisible,
  projectName,
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", updatePosition);

    return () => {
      window.removeEventListener("mousemove", updatePosition);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: position.y + 4, // 200px offset from the cursor
        left: position.x + 4, // 200px offset from the cursor
        pointerEvents: "none",
        zIndex: 1000,
      }}
      className="hidden md:block"
    >
      <div
        className={
          "mt-4 flex min-w-max items-center justify-center gap-1 whitespace-nowrap rounded-md bg-foreground p-1 text-[11px] font-normal capitalize text-background shadow-lg"
        }
      >
        {projectName}
        <div className="rounded-[4px] bg-muted p-[1px] text-primary">
          <ArrowUpRight className="h-3 w-3" />
        </div>
      </div>
    </div>
  );
};

export default CustomCursor;
