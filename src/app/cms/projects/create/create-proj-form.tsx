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
import { useState } from "react";
import { handleRemoveTag } from "@/utils/functions/cms/handle-remove-tag";
import TagBadge from "../../_components/tag-badge";
import { FileUpload } from "@/components/ui/file-upload";
import { useUploadThing } from "@/lib/uploadthing";
import { Progress } from "@/components/ui/progress";
import { handleKeyDown } from "@/utils/functions/cms/handle-key-down";
import { createProjectAction } from "./_actions";

const projectSchema = z.object({
  projectName: z.string().min(1, "Project name is required"),
  projectDesc: z
    .string()
    .min(10, "Project description must be at least 10 characters"),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
  githubLink: z.string().url("Must be a valid URL"),
  liveLink: z.string().url("Must be a valid URL"),
  demoVideoLink: z.string(),
  likes: z.number().nonnegative(),
  thumbnailLink: z.string(),
  isPaid: z.boolean(),
  oldPrice: z.string().refine((val) => /^\d+$/.test(val), {
    message: "oldPrice must contain only numbers",
  }),
  newPrice: z.string().refine((val) => /^\d+$/.test(val), {
    message: "newPrice must contain only numbers",
  }),
  isCompleted: z.boolean(),
  isPublished: z.boolean(),
  publishingDate: z.string(),
});

export default function CreateProjectForm() {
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
      publishingDate: new Date().toISOString().split("T")[0],
    },
  });

  const { toast } = useToast();
  const router = useRouter();
  const [tags, setTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>("");
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [videoUploadProgress, setVideoUploadProgress] = useState<number>(0);

  const { startUpload } = useUploadThing("imageUploader", {
    onClientUploadComplete: (data) => {
      if (data && data.length > 0) {
        const uploadedFileUrl = data[0].url;
        form.setValue("thumbnailLink", uploadedFileUrl);
        toast({
          title: "✅ Thumbnail uploaded successfully!",
        });
        setUploadProgress(0);
      }
    },
    onUploadProgress: (progress) => {
      setUploadProgress(progress * 100);
    },
  });

  const { startUpload: startVideoUpload } = useUploadThing("videoUploader", {
    onClientUploadComplete: (data) => {
      if (data && data.length > 0) {
        const uploadedVideoUrl = data[0].url;
        form.setValue("demoVideoLink", uploadedVideoUrl);
        toast({
          title: "✅ Demo video uploaded successfully!",
        });
        setVideoUploadProgress(0);
      }
    },
    onUploadProgress: (progress) => {
      setVideoUploadProgress(progress * 100);
    },
  });

  const handleFileUpload = async (files: File[]) => {
    try {
      await startUpload(files);
    } catch (error) {
      toast({
        title: "🚨 Thumbnail upload failed",
        description: "Please try again later.",
        variant: "destructive",
      });
      setUploadProgress(0);
    }
  };

  const handleVideoUpload = async (files: File[]) => {
    try {
      await startVideoUpload(files);
    } catch (error) {
      toast({
        title: "🚨 Demo video upload failed",
        description: "Please try again later.",
        variant: "destructive",
      });
      setVideoUploadProgress(0);
    }
  };

  async function onSubmit(values: z.infer<typeof projectSchema>) {
    console.log("🚀 ~ onSubmit ~ values:", values);
    // Implement your project creation logic here
    try {
      const response = await createProjectAction(values);
      if (!response) {
        toast({
          title: "🚨 Project creation failed",
        });
        return;
      }
      toast({
        title: "✅ New Project created successfully!",
      });

      router.push("/cms/projects");
    } catch (error) {
      form.reset();
      console.log("error", error);
      return error;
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

        <FormField
          control={form.control}
          name="demoVideoLink"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Demo Video</FormLabel>
              <FormControl>
                <div className="w-full max-w-4xl mx-auto min-h-96 border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
                  <FileUpload onChange={handleVideoUpload} />
                  {videoUploadProgress > 0 && (
                    <Progress value={videoUploadProgress} className="mt-4" />
                  )}
                </div>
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
                <div className="w-full max-w-4xl mx-auto min-h-96 border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
                  <FileUpload onChange={handleFileUpload} />
                  {uploadProgress > 0 && (
                    <Progress value={uploadProgress} className="mt-4" />
                  )}
                </div>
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
