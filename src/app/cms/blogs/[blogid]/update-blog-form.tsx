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
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { blogByIdAction, updateBlogAction } from "./_actions";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import TagBadge from "../../_components/tag-badge";
import { handleRemoveTag } from "@/utils/functions/cms/handle-remove-tag";
const blogSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  tags: z
    .array(z.string().min(1, "Tag is required"))
    .min(1, "At least one tag is required"),
  views: z.string().min(1, "Views are required"),
  articleLink: z.string().url("Please enter a valid URL"),
  publishingDate: z.string().transform((date) => `${date}T00:00:00Z`),
  isPublished: z.boolean(),
});

type BlogFormProps = {
  blogid: string;
};

export default function UpdateBlogForm({ blogid }: BlogFormProps) {
  const { toast } = useToast();
  const router = useRouter();

  const { data, isLoading } = useQuery({
    queryKey: ["get-blog", blogid],
    queryFn: () => blogByIdAction(blogid),
  });

  const form = useForm<z.infer<typeof blogSchema>>({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: "",
      description: "",
      tags: [],
      views: "",
      articleLink: "",
      publishingDate: "",
      isPublished: false,
    },
  });

  const [tags, setTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>("");

  // Update form values when data is fetched
  useEffect(() => {
    if (data) {
      form.reset({
        title: data.title || "",
        description: data.description || "",
        tags: data.tags || [],
        views: data.views || "",
        articleLink: data.articleLink || "",
        publishingDate: data.publishingDate
          ? new Date(data.publishingDate).toISOString().split("T")[0]
          : "",
        isPublished: data.isPublished || false,
      });

      setTags(data.tags || []);
    }
  }, [data, form]);

  if (isLoading) {
    return <div>Loading... but fix this later please</div>;
  }

  const handleTagInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim()) {
      e.preventDefault(); // Prevent form submission on Enter key
      const newTag = inputValue.trim();
      if (newTag) {
        const updatedTags = [...tags, newTag];
        setTags(updatedTags);
        form.setValue("tags", updatedTags); // Update form's tags field
      }
      setInputValue("");
    }
  };

  async function onSubmit(values: z.infer<typeof blogSchema>) {
    try {
      const response = await updateBlogAction(blogid, values);
      if (!response) {
        toast({
          title: "🚨 Updating Blog failed",
        });
        return;
      }
      toast({
        title: "✅ Blog updated successfully!",
      });

      router.push("/cms/blogs");
    } catch (error) {
      toast({ title: " ❌ Failed to update blog.", variant: "destructive" });
    }
  }

  return (
    <>
      <h1 className="text-red-400">Blog ID: {blogid}</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="Blog Title" {...field} />
                </FormControl>
                <FormDescription>
                  Enter the title of the blog post.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Input placeholder="Blog Description" {...field} />
                </FormControl>
                <FormDescription>
                  Provide a brief description of the blog post.
                </FormDescription>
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
                  {/* Render Tags as Badges with a removable cross icon */}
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
                      onKeyDown={handleKeyDown}
                    />
                  </FormControl>
                  <FormDescription>
                    Add relevant tags to the blog post.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="views"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Views</FormLabel>
                <FormControl>
                  <Input placeholder="Total Views" {...field} />
                </FormControl>
                <FormDescription>Enter the total views.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="articleLink"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Article Link</FormLabel>
                <FormControl>
                  <Input
                    type="url"
                    placeholder="Enter Medium link"
                    {...field}
                  />
                </FormControl>
                <FormDescription>Provide the article link.</FormDescription>
                <FormMessage />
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
                  <Input type="date" placeholder="Publishing Date" {...field} />
                </FormControl>
                <FormDescription>Select the publishing date.</FormDescription>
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
                  Check if the blog post is published.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit">Update Blog</Button>
        </form>
      </Form>
    </>
  );
}
