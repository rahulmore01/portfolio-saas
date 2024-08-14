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
import { CreateBlogAction } from "./actions";

const blogSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  tags: z
    .array(z.string().min(1, "Tag is required"))
    .min(1, "At least one tag is required"),
  views: z.string(),
  publishingDate: z.string().nonempty("Publishing Date is required"),
  published: z.boolean(),
});

type BlogFormProps = {
  defaultValues?: Partial<z.infer<typeof blogSchema>>;
};

// we are hitting server action inside client component
async function onSubmit(values: z.infer<typeof blogSchema>) {
  console.log(values);
  await CreateBlogAction(values);
  // Do something with the form values.
  // ✅ This will be type-safe and validated.
  // async function onSubmit(data: z.infer<typeof FormSchema>) {
  //     try {

  //       const response = await storeArticles(
  //         data?.title,
  //         data?.subtitle,
  //         data?.slug,
  //         data?.article,
  //         data?.author,
  //         data?.category,
  //         data?.keywords,
  //         imageUploadUrl,
  //         data?.image_alt,
  //         params?.site_id
  //       );
  //       toast("Article is published");
  //       form.reset();
  //       return response;
  //     } catch (error) {
  //       console.log("error", error);
  //       return error;
  //     }
  //   }
}

export default function CreateBlogForm({ defaultValues }: BlogFormProps) {
  const form = useForm<z.infer<typeof blogSchema>>({
    resolver: zodResolver(blogSchema),
    defaultValues: defaultValues || {
      title: "",
      description: "",
      tags: [],
      views: "",
      publishingDate: "",
      published: false,
    },
  });

  const handleTagInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const tagsArray = e.target.value
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag !== "");
    form.setValue("tags", tagsArray);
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

        <FormField
          control={form.control}
          name="tags"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tags</FormLabel>
              <FormControl>
                <Input
                  placeholder="Tags (comma-separated)"
                  value={field.value.join(", ")} // Display tags as comma-separated string
                  onChange={handleTagInputChange}
                />
              </FormControl>
              <FormDescription>
                Add relevant tags to the blog post.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="views"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Views</FormLabel>
              <FormControl>
                <Input
                  type="text" // Changed to text
                  placeholder="Number of Views"
                  {...field}
                />
              </FormControl>
              <FormDescription>Enter the number of views.</FormDescription>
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
          name="published"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Published</FormLabel>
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

        <Button type="submit">Save Changes</Button>
      </form>
    </Form>
  );
}
