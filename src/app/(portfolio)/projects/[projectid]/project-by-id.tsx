import React, { useState, useEffect } from "react";
import useDebounce from "@/hooks/useDebounce";
import { useGetProjById } from "@/hooks/useGetProjById";
import ProjectCardSkeleton from "../_components/loading";
import ProjectCard from "../../_components/project-card";
import { SectionHeadWithBtn } from "@/components/common/section-head";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import TagsWithIcons from "@/components/common/tech-icons-for-tags";
import { formatDate } from "@/utils/functions/common/format-date";
import ButtonWithLink from "@/components/common/btn-with-link";
import { LuHeart } from "react-icons/lu";
import { PiCurrencyDollarBold, PiGithubLogo, PiGlobe } from "react-icons/pi";
import { useToast } from "@/components/ui/use-toast";
import { increaseLikesAction } from "./_actions";
import { Button } from "@/components/ui/button";

export default function ProjectById({ projectId }: { projectId: string }) {
  const { toast } = useToast();
  const { data: project, isLoading } = useGetProjById(projectId);
  const [likes, setLikes] = useState<number>(0);
  const [isLiking, setIsLiking] = useState<boolean>(false);

  // Update likes state when the project data is available
  useEffect(() => {
    if (project) {
      setLikes(project.likes);
    }
  }, [project]);

  // Use the custom debounce hook

  const handleLikeIncrement = useDebounce(async () => {
    if (isLiking) return; // Prevent spamming by checking the disabled state
    setIsLiking(true); // Disable the button
    try {
      const response = await increaseLikesAction(projectId);

      // Use type guards to check for the 'error' property
      if ("error" in response) {
        if (response.error.includes("Rate limit exceeded")) {
          toast({
            title: "🚨 Rate limit exceeded",
            description:
              "You have exceeded the maximum number of likes. Please try again later.",
          });
        } else {
          toast({
            title: "🚨 Like action failed",
            description: response.error,
          });
        }
        return;
      }
      // If there's no error, it must be a successful response
      setLikes(response.likes);
      toast({
        title: "Thank you for 🧡 ",
      });
    } catch (error) {
      console.log("error", error);
      toast({
        title: "🚨 Something went wrong",
        description: "Please try again later.",
      });
    } finally {
      setIsLiking(false); // Re-enable the button after the operation
    }
  }, 1000); // 1-second debounce delay

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <ProjectCardSkeleton />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-gray-500">Project not found.</p>
      </div>
    );
  }

  const formattedDate = formatDate(project.publishingDate);

  return (
    <div className="w-full">
      <SectionHeadWithBtn
        title={project.projectName}
        description={project.projectDesc}
        icon={<HiOutlineRocketLaunch strokeWidth={1.5} />}
        href="projects"
        btnText="All Projects"
      />
      <div className="flex w-full flex-col items-start justify-center gap-8 md:flex-row md:items-center md:justify-start">
        <ProjectCard
          id={project.id}
          projectName={project.projectName}
          projectDesc={project.projectDesc}
          tags={project.tags}
          githubLink={project.githubLink}
          liveLink={project.liveLink}
          demoVideoLink={project.demoVideoLink}
          likes={project.likes}
          thumbnailLink={project.thumbnailLink}
          isPaid={project.isPaid}
          oldPrice={project.oldPrice}
          newPrice={project.newPrice}
          isCompleted={project.isCompleted}
          publishingDate={project.publishingDate}
        />
        <div className="flex w-full max-w-[470px] flex-col items-start justify-start space-y-8 p-4">
          <div className="flex w-full items-start justify-between gap-4">
            <TagsWithIcons tags={project.tags} forProjectCard={true} />
            <h6 className="text-sm font-thin text-primary-foreground">
              {formattedDate}
            </h6>
          </div>
          <div className="flex w-full items-center justify-between gap-4">
            {project.githubLink === "https://na.com" ||
            project.githubLink === "" ? (
              <Button className="flex w-full cursor-not-allowed flex-row-reverse items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border px-2 py-[10px] text-sm font-[500] text-primary hover:bg-muted-foreground">
                No access
                <PiGithubLogo className="ml-1 h-5 w-5" strokeWidth={2} />
              </Button>
            ) : (
              !project.isPaid && (
                <ButtonWithLink
                  className="flex w-full flex-row-reverse items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border px-2 py-[10px] text-sm font-[500] text-primary hover:bg-muted-foreground"
                  href={project.githubLink}
                  btnText="Github"
                  newTab={true}
                  icon={
                    <PiGithubLogo className="ml-1 h-5 w-5" strokeWidth={2} />
                  }
                />
              )
            )}

            {project.liveLink === "https://na.com" ||
            project.liveLink === "" ? (
              <Button className="flex w-full cursor-not-allowed flex-row-reverse items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border px-2 py-[10px] text-sm font-[500] text-primary hover:bg-muted-foreground">
                Not Live
                <PiGlobe className="ml-1 h-5 w-5" strokeWidth={2} />
              </Button>
            ) : (
              <ButtonWithLink
                className="flex w-full flex-row-reverse items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border px-2 py-[10px] text-sm font-[500] text-primary hover:bg-muted-foreground"
                href={project.liveLink}
                btnText="See Live"
                newTab={true}
                icon={<PiGlobe className="ml-1 h-5 w-5" strokeWidth={2} />}
              />
            )}
          </div>

          {project.isPaid ? (
            <ButtonWithLink
              className="flex w-full cursor-pointer flex-row-reverse items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border bg-foreground px-2 py-[10px] text-sm font-[500] text-white hover:text-black dark:text-black dark:hover:text-white"
              href={`${process.env.NEXT_PUBLIC_GUMROAD_REDIRECT}`}
              btnText={`Buy at - ${project.newPrice}`}
              newTab={true}
              icon={
                <PiCurrencyDollarBold className="h-3 w-3" strokeWidth={2} />
              }
            />
          ) : (
            <>
              <Button
                onClick={handleLikeIncrement}
                disabled={isLiking} // Disable button while processing
                className={`flex w-full cursor-pointer items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border px-2 py-[10px] text-sm font-[500] ${
                  isLiking
                    ? "cursor-not-allowed bg-gray-400"
                    : "bg-foreground text-white hover:text-black dark:text-black dark:hover:text-white"
                }`}
              >
                Like project
                <LuHeart className="h-4 w-4" strokeWidth={2} />
                <span className="text-[10px] font-thin">
                  {"("}
                  {likes}
                  {")"}
                </span>
              </Button>
              <span className="mx-auto text-vsm font-thin text-secondary">
                You can add upto 5 likes per min.
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
