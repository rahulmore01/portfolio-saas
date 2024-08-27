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
import { useCallback, useEffect, useState } from "react";
import { handleRemoveTag } from "@/utils/functions/cms/handle-remove-tag";
import TagBadge from "../../_components/tag-badge";
import { handleKeyDown } from "@/utils/functions/cms/handle-key-down";
import { techStackByIdAction, updateTechStackAction } from "./_actions";
import { techStackSchema } from "../../_validations/validations";
import FileUploadWrapper from "../../_components/file-upload-wrapper";
import { useQuery } from "@tanstack/react-query";

type TechStackFormProps = {
  tsid: string;
};

export default function UpdateTechStackForm({ tsid }: TechStackFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [tags, setTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>("");

  const form = useForm<z.infer<typeof techStackSchema>>({
    resolver: zodResolver(techStackSchema),
    defaultValues: {
      techStackName: "",
      techStackImg: "",
      techStackTags: [],
      isPublished: false,
    },
  });

  const { data, isLoading } = useQuery({
    queryKey: ["get-tech-stack", tsid],
    queryFn: () => techStackByIdAction(tsid),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });

  useEffect(() => {
    if (data) {
      form.reset({
        techStackName: data.techStackName || "",
        techStackImg: data.techStackImg || "",
        techStackTags: data.techStackTags || [],
        isPublished: data.isPublished || false,
      });

      setTags(data.techStackTags || []);
    }
  }, [data, form]);

  const handleFileUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue("techStackImg", fileUrl || "");
    },
    [form],
  );

  const onSubmit = useCallback(
    async (values: z.infer<typeof techStackSchema>) => {
      try {
        const response = await updateTechStackAction(tsid, {
          ...values,
          techStackImg: values.techStackImg || "",
          techStackTags: tags,
        });

        if (!response) {
          toast({
            title: "🚨 Tech Stack update failed",
          });
          return;
        }

        toast({
          title: "✅ Tech Stack updated successfully!",
        });
        router.push("/cms/tech-stack");
      } catch (error) {
        form.reset();
        console.error("Error updating tech stack:", error);
      }
    },
    [tsid, toast, router, form, tags],
  );

  const handleTagInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setInputValue(e.target.value);
    },
    [],
  );

  if (isLoading) {
    return <div>Loading... but fix this later please</div>;
  }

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
        <FormField
          control={form.control}
          name="techStackImg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Upload thumbnail</FormLabel>
              <FormControl>
                <FileUploadWrapper
                  onFileUpload={handleFileUpload}
                  alreadyUploadedImg={`${data?.techStackImg}`}
                />
              </FormControl>
              <FormDescription>Upload your thumbnail here.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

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
                    onRemove={() => handleRemoveTag(tags, setTags, form, index)}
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
                      setInputValue,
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

        <Button type="submit">Update Tech Stack</Button>
      </form>
    </Form>
  );
}
