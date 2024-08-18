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
import { educationSchema } from "@/app/cms/_validations/validations";
import { createEducationAction } from "./_actions";

export default function CreateEducationForm() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof educationSchema>>({
    resolver: zodResolver(educationSchema),
    defaultValues: {
      qualification: "",
      collegeName: "",
      duration: "",
      gpa: "",
      achievement: "",
      isPublished: false,
    },
  });

  async function onSubmit(values: z.infer<typeof educationSchema>) {
    try {
      const response = await createEducationAction(values);

      if (!response) {
        toast({
          title: "🚨 Education creation failed",
        });
        return;
      }

      toast({
        title: "✅ Education created successfully!",
      });
      router.push("/cms/about");
    } catch (error) {
      console.error("Error creating education:", error);
      toast({
        title: "🚨 An error occurred",
        description: "Failed to create education. Please try again.",
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="qualification"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Qualification</FormLabel>
              <FormControl>
                <Input placeholder="Qualification" {...field} />
              </FormControl>
              <FormDescription>
                Enter the qualification obtained.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="collegeName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>College Name</FormLabel>
              <FormControl>
                <Input placeholder="College Name" {...field} />
              </FormControl>
              <FormDescription>
                Enter the name of the college or university.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="duration"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Duration</FormLabel>
              <FormControl>
                <Input placeholder="Duration (e.g., 2015-2019)" {...field} />
              </FormControl>
              <FormDescription>Enter the duration of study.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="gpa"
          render={({ field }) => (
            <FormItem>
              <FormLabel>GPA</FormLabel>
              <FormControl>
                <Input placeholder="GPA (e.g., 3.8)" {...field} />
              </FormControl>
              <FormDescription>
                Enter the GPA or equivalent score.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="achievement"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Achievement</FormLabel>
              <FormControl>
                <Input placeholder="Achievements" {...field} />
              </FormControl>
              <FormDescription>
                Enter any achievements during the education.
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
                Check if the education is published.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Create Education</Button>
      </form>
    </Form>
  );
}
