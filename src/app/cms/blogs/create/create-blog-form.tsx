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
import { createBlogAction } from "./_actions";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { handleRemoveTag } from "@/utils/functions/cms/handle-remove-tag";
import TagBadge from "../../_components/tag-badge";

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
  defaultValues?: Partial<z.infer<typeof blogSchema>>;
};

export default function CreateBlogForm({ defaultValues }: BlogFormProps) {
  const form = useForm<z.infer<typeof blogSchema>>({
    resolver: zodResolver(blogSchema),
    defaultValues: defaultValues || {
      title: "",
      description: "",
      tags: [],
      views: "",
      articleLink: "",
      publishingDate: "",
      isPublished: false,
    },
  });
  const { toast } = useToast();
  const router = useRouter();

  const [tags, setTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>("");

  // we are hitting server action inside client component
  async function onSubmit(values: z.infer<typeof blogSchema>) {
    try {
      const response = await createBlogAction(
        values.title,
        values.description,
        values.tags,
        values.views,
        values.articleLink,
        values.publishingDate,
        values.isPublished
      );
      if (!response) {
        toast({
          title: "🚨 Blog creation failed",
        });
        return;
      }
      toast({
        title: "✅ New blog created successfully!",
      });

      router.push("/cms/blogs");
    } catch (error) {
      form.reset();
      console.log("error", error);
      return error;
    }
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

  return (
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
                <Input type="url" placeholder="Enter Medium link" {...field} />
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
              <FormLabel>isPublished</FormLabel>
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
        <Button type="submit">Create Blog</Button>
      </form>
    </Form>
  );
}
