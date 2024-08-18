"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { handleRemoveTag } from "@/utils/functions/cms/handle-remove-tag";
import TagBadge from "../../_components/tag-badge";
import { handleKeyDown } from "@/utils/functions/cms/handle-key-down";
import { projectByIdAction, updateProjectAction } from "./_actions";
import { projectSchema } from "../../_validations/validations";
import { useQuery } from "@tanstack/react-query";
import FileUploadWrapper from "../../_components/file-upload-wrapper";

type UpdateProjectFormProps = {
  projectId: string;
};

export default function UpdateProjectForm({
  projectId,
}: UpdateProjectFormProps) {
  const form = useForm<z.infer<typeof projectSchema>>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      projectName: "",
      projectDesc: "",
      tags: [],
      githubLink: "",
      liveLink: "",
      demoVideoLink: "",
      likes: 0,
      thumbnailLink: "",
      isPaid: false,
      oldPrice: "",
      newPrice: "",
      isCompleted: false,
      isPublished: false,
      publishingDate: "",
    },
  });

  const { toast } = useToast();
  const router = useRouter();
  const [tags, setTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>("");

  const { data, isLoading } = useQuery({
    queryKey: ["get-project", projectId],
    queryFn: () => projectByIdAction(projectId),
    staleTime: 5 * 60 * 1000, // Cache data for 5 minutes
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (data) {
      form.reset({
        projectName: data.projectName || "",
        projectDesc: data.projectDesc || "",
        tags: data.tags || [],
        githubLink: data.githubLink || "",
        liveLink: data.liveLink || "",
        demoVideoLink: data.demoVideoLink || "",
        likes: data.likes || 0,
        thumbnailLink: data.thumbnailLink || "",
        isPaid: data.isPaid || false,
        oldPrice: data.oldPrice?.toString() || "",
        newPrice: data.newPrice?.toString() || "",
        isCompleted: data.isCompleted || false,
        isPublished: data.isPublished || false,
        publishingDate: data.publishingDate
          ? new Date(data.publishingDate).toISOString().split("T")[0]
          : "",
      });

      setTags(data.tags || []);
    }
  }, [data, form]);

  if (isLoading) {
    return <div>Loading... but fix this later please</div>;
  }

  const handleFileUpload = (fileUrl: string) => {
    console.log("🚀 ~ handleimageUpload ~ fileUrl:", fileUrl);

    form.setValue("thumbnailLink", fileUrl || "");
  };
  const handleGifUpload = (fileUrl: string) => {
    //   we are using demovideolink, because its a string so doesnt matter to change name, other wise we will have to change schema and add a field called demogiflink
    console.log("🚀 ~ handleGifUpload ~ fileUrl:", fileUrl);

    form.setValue("demoVideoLink", fileUrl || "");
  };

  //   const handleVideoUpload = (fileUrl: string) => {
  //     form.setValue("demoVideoLink", fileUrl || "");
  //   };

  async function onSubmit(values: z.infer<typeof projectSchema>) {
    try {
      const response = await updateProjectAction(projectId, {
        ...values,
        thumbnailLink: values.thumbnailLink || "",
      });

      if (!response) {
        toast({
          title: "🚨 Project update failed",
        });
        return;
      }

      toast({
        title: "✅ Project updated successfully!",
      });
      router.push("/cms/projects");
    } catch (error) {
      form.reset();
      console.error("Error updating project:", error);
    }
  }

  const handleTagInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="projectName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Name</FormLabel>
              <FormControl>
                <Input placeholder="Project Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="projectDesc"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Project Description" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div>
          <FormField
            control={form.control}
            name="tags"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tags</FormLabel>
                <div className="mb-2 flex flex-wrap gap-1">
                  {tags.map((tag, index) => (
                    <TagBadge
                      key={index}
                      tag={tag}
                      onRemove={() =>
                        handleRemoveTag(tags, setTags, form, index)
                      }
                    />
                  ))}
                </div>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Tags (comma-separated)"
                    value={inputValue}
                    onChange={handleTagInputChange}
                    onKeyDown={(e) =>
                      handleKeyDown(
                        e,
                        "tags",
                        tags,
                        setTags,
                        form,
                        inputValue,
                        setInputValue
                      )
                    }
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="githubLink"
          render={({ field }) => (
            <FormItem>
              <FormLabel>GitHub Link</FormLabel>
              <FormControl>
                <Input placeholder="https://github.com/your-repo" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="liveLink"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Live Link</FormLabel>
              <FormControl>
                <Input placeholder="https://your-project.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* video link implementation */}
        {/* <FormField
          control={form.control}
          name="demoVideoLink"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Demo Video</FormLabel>
              <FormControl>
                <FileUploadWrapper
                  onFileUpload={handleVideoUpload}
                  alreadyUploadedVideo={`${data?.demoVideoLink}`}
                />
              </FormControl>
              <FormDescription>Upload your demo video here.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        /> */}

        <FormField
          control={form.control}
          //   we are using demovideo link, because its a string so doesnt matter to change name, other wise we will have to change schema
          name="demoVideoLink"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Demo Video</FormLabel>
              <FormControl>
                <FileUploadWrapper
                  onFileUpload={handleGifUpload}
                  alreadyUploadedGif={`${data?.demoVideoLink}`}
                />
              </FormControl>
              <FormDescription>Upload your demo video here.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="thumbnailLink"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Upload thumbnail</FormLabel>
              <FormControl>
                <FileUploadWrapper
                  onFileUpload={handleFileUpload}
                  alreadyUploadedImg={`${data?.thumbnailLink}`}
                />
              </FormControl>
              <FormDescription>Upload your thumbnail here.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="isPaid"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>Paid Project</FormLabel>
                <FormDescription>
                  Check if this is a paid project.
                </FormDescription>
              </div>
            </FormItem>
          )}
        />

        {form.watch("isPaid") && (
          <>
            <FormField
              control={form.control}
              name="oldPrice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Old Price</FormLabel>
                  <FormControl>
                    <Input placeholder="Old Price" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="newPrice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Price</FormLabel>
                  <FormControl>
                    <Input placeholder="New Price" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        )}

        <FormField
          control={form.control}
          name="isCompleted"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>Project Completed</FormLabel>
                <FormDescription>
                  Check if the project is completed.
                </FormDescription>
              </div>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="isPublished"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>Project Published</FormLabel>
                <FormDescription>
                  Check if the project is published.
                </FormDescription>
              </div>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="publishingDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Publishing Date</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Create Project</Button>
      </form>
    </Form>
  );
}
