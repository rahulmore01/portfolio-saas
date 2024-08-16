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
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { handleRemoveTag } from "@/utils/functions/cms/handle-remove-tag";
import TagBadge from "../../_components/tag-badge";
import { FileUpload } from "@/components/ui/file-upload";
import { useUploadThing } from "@/lib/uploadthing";
import { Progress } from "@/components/ui/progress"; // Import Progress component
import { handleKeyDown } from "@/utils/functions/cms/handle-key-down";
import { createTechStackAction } from "./_actions";

const techStackSchema = z.object({
  techStackName: z.string().min(1, "Technology name is required"),
  techStackImg: z.string().optional(),
  techStackTags: z
    .array(z.string().min(1, "Tag is required"))
    .min(1, "At least one tag is required"),
  isPublished: z.boolean(),
});

type TechStackFormProps = {
  defaultValues?: Partial<z.infer<typeof techStackSchema>>;
};

export default function CreateTechStackForm({
  defaultValues,
}: TechStackFormProps) {
  const form = useForm<z.infer<typeof techStackSchema>>({
    resolver: zodResolver(techStackSchema),
    defaultValues: defaultValues || {
      techStackName: "",
      techStackImg: "",
      techStackTags: [],
      isPublished: false,
    },
  });

  const { toast } = useToast();
  const router = useRouter();
  const [tags, setTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>("");
  const [uploadProgress, setUploadProgress] = useState<number>(0); // State to manage upload progress

  const { startUpload } = useUploadThing("imageUploader", {
    onClientUploadComplete: (data) => {
      if (data && data.length > 0) {
        console.log("🚀 ~ data:", data);
        const uploadedFileUrl = data[0].url;
        console.log("🚀 ~ uploadedFileUrl:", uploadedFileUrl);

        form.setValue("techStackImg", uploadedFileUrl);
        toast({
          title: "✅ Image uploaded successfully!",
        });
        setUploadProgress(0);
      }
    },
    onUploadProgress: (progress) => {
      setUploadProgress(progress * 100); // Update progress bar
    },
  });

  const handleFileUpload = async (files: File[]) => {
    try {
      await startUpload(files);
    } catch (error) {
      toast({
        title: "🚨 Img upload failed",
        description: "Please try again later.",
        variant: "destructive",
      });
      setUploadProgress(0); // Reset progress on failure
    }
  };

  async function onSubmit(values: z.infer<typeof techStackSchema>) {
    console.log("🚀 ~ onSubmit ~ values:", values);
    try {
      const response = await createTechStackAction(
        values.techStackName,
        values.techStackImg || "",
        values.techStackTags,
        values.isPublished
      );
      if (!response) {
        toast({
          title: "🚨 Teck-Stack creation failed",
        });
        return;
      }
      toast({
        title: "✅ New Teck-Stack created successfully!",
      });

      router.push("/cms/tech-stack");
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
          name="techStackName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Technology Name</FormLabel>
              <FormControl>
                <Input placeholder="Technology Name" {...field} />
              </FormControl>
              <FormDescription>
                Enter the name of the technology stack.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="w-full max-w-4xl mx-auto min-h-96 border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
          <FileUpload onChange={handleFileUpload} />
          {uploadProgress > 0 && (
            <Progress value={uploadProgress} className="mt-4" />
          )}
        </div>

        <div>
          <FormField
            control={form.control}
            name="techStackTags"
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
                        "techStackTags",
                        tags,
                        setTags,
                        form,
                        inputValue,
                        setInputValue
                      )
                    }
                  />
                </FormControl>
                <FormDescription>
                  Add relevant tags to the technology stack.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="isPublished"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Is Published</FormLabel>
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <FormDescription>
                Check if the technology stack is published.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Create Tech Stack</Button>
      </form>
    </Form>
  );
}
