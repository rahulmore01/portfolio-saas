"use client";
import React from "react";
import { Badge } from "@/components/ui/badge";
import { IconType } from "react-icons";
import {
  TbBrandReact,
  TbBrandRedux,
  TbBrandFramerMotion,
  TbSeo,
} from "react-icons/tb";
import {
  FaHtml5,
  FaSquare,
  FaServer,
  FaWandMagicSparkles,
  FaCcStripe,
} from "react-icons/fa6";
import {
  BiLogoTailwindCss,
  BiLogoTypescript,
  BiLogoPostgresql,
  BiSolidCloudUpload,
} from "react-icons/bi";
import { IoLogoNodejs, IoLogoFigma } from "react-icons/io5";
import {
  SiShadcnui,
  SiMaterialdesign,
  SiClerk,
  SiAuth0,
  SiJsonwebtokens,
  SiLucia,
  SiPnpm,
  SiExpress,
  SiMongodb,
  SiReactquery,
  SiAxios,
  SiFramer,
  SiPrisma,
  SiDrizzle,
  SiMongoose,
  SiSocketdotio,
  SiMockserviceworker,
} from "react-icons/si";
import { RiNpmjsFill, RiSupabaseFill, RiNextjsFill } from "react-icons/ri";
import { PiWebhooksLogoBold } from "react-icons/pi";
import { DiGoogleAnalytics } from "react-icons/di";
import { AiFillOpenAI } from "react-icons/ai";
import { GoTypography } from "react-icons/go";
import { CgFormatCenter } from "react-icons/cg";
import { FaJsSquare } from "react-icons/fa";

// Define icon and color mappings
const iconMapping: Record<string, IconType> = {
  react: TbBrandReact,
  html: FaHtml5,
  tailwind: BiLogoTailwindCss,
  javascript: FaJsSquare,
  node: IoLogoNodejs,
  typescript: BiLogoTypescript,
  shadcn: SiShadcnui,
  material: SiMaterialdesign,
  clerk: SiClerk,
  auth0: SiAuth0,
  jwt: SiJsonwebtokens,
  lucia: SiLucia,
  pnpm: SiPnpm,
  npm: RiNpmjsFill,
  express: SiExpress,
  supabase: RiSupabaseFill,
  mongodb: SiMongodb,
  postgresql: BiLogoPostgresql,
  center: CgFormatCenter,
  redux: TbBrandRedux,
  tanstackQuery: SiReactquery,
  axios: SiAxios,
  figma: IoLogoFigma,
  framer: SiFramer,
  typography: GoTypography,
  framerMotion: TbBrandFramerMotion,
  magic: FaWandMagicSparkles,
  nextjs: RiNextjsFill,
  server: FaServer,
  prisma: SiPrisma,
  drizzle: SiDrizzle,
  mongoose: SiMongoose,
  cloud: BiSolidCloudUpload,
  stripe: FaCcStripe,
  socket: SiSocketdotio,
  mock: SiMockserviceworker,
  webhooks: PiWebhooksLogoBold,
  seo: TbSeo,
  analytics: DiGoogleAnalytics,
  openai: AiFillOpenAI,
};

const iconColors: Record<string, string> = {
  react: "#61dafb",
  html: "#e34f26",
  tailwind: "#38bdf8",
  javascript: "#f7df1e",
  node: "#8cc84b",
  typescript: "#3178c6",
  shadcn: "#f97316",
  material: "#0081cb",
  clerk: "#6e5c3e",
  auth0: "#eb5424",
  jwt: "#7f8c8d",
  lucia: "#a0b1c0",
  pnpm: "#f6921e",
  npm: "#cb3837",
  express: "#ffffff",
  supabase: "#40CF8F",
  mongodb: "#47a248",
  postgresql: "#336791",
  center: "#009f8c",
  redux: "#764abc",
  tanstackQuery: "#ff4154",
  axios: "#5a29e3",
  figma: "#f24e1e",
  framer: "#a2463a",
  typography: "#2b7489",
  framerMotion: "#FA4DA2",
  magic: "#f9a828",
  nextjs: "#fffff",
  server: "#baa67a",
  prisma: "#5967D8",
  drizzle: "#C5F74E",
  mongoose: "#4a3f39",
  cloud: "#0065fc",
  stripe: "#6772e5",
  socket: "#26C2A0",
  mock: "#ffffff",
  webhooks: "#61D9FB",
  seo: "#8e24aa",
  analytics: "#fbbc05",
  openai: "#3c4a8c",
};

// Get icon and color for a tag
const getIconForTag = (tag: string): [IconType, string] | null => {
  const normalizedTag = tag.toLowerCase();
  const iconKey = Object.keys(iconMapping).find(
    (key) =>
      key.toLowerCase().includes(normalizedTag.slice(0, 3)) ||
      normalizedTag.includes(key.toLowerCase()),
  );

  if (!iconKey) return null;

  const Icon = iconMapping[iconKey as keyof typeof iconMapping];
  const color = iconColors[iconKey as keyof typeof iconColors] || "gray"; // Default color if not found

  return [Icon, color];
};

interface TagsWithIconsProps {
  tags: string[];
  forProjectCard?: boolean;
}

const TagsWithIcons: React.FC<TagsWithIconsProps> = ({
  tags,
  forProjectCard,
}) => {
  return (
    <div className="flex gap-1 md:gap-2">
      {tags.slice(0, forProjectCard ? 6 : 3).map((tag, index) => {
        const result = getIconForTag(tag);
        if (!result) return null; // Don't render anything if there's no matching icon

        const [Icon, color] = result;

        return (
          <Badge
            className={`md:text-vsm vs:px-2 vs:py-[2px] rounded-full bg-muted p-1 ${forProjectCard ? "vs:px-1 !px-1 md:px-1" : "vs:px-2 p-1"} hover:bg-muted md:px-3 md:py-1`}
            key={index}
          >
            <Icon
              className={`${forProjectCard ? "vs:mr-0" : "vs:mr-1"} vs:inline h-4 w-4`}
              style={{ color }}
            />
            {!forProjectCard && (
              <span className="vs:block hidden text-[10px] font-thin text-primary-foreground md:text-[12px]">
                {tag}
              </span>
            )}
          </Badge>
        );
      })}
    </div>
  );
};

export default React.memo(TagsWithIcons);
