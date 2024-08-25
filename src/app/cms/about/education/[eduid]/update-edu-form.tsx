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
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { educationSchema } from "@/app/cms/_validations/validations";
import { educationByIdAction, updateEducationAction } from "./_actions";

type UpdateEducationFormProps = {
  eduId: string;
};

export default function UpdateEducationForm({
  eduId,
}: UpdateEducationFormProps) {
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

  const { toast } = useToast();
  const router = useRouter();

  const { data, isLoading } = useQuery({
    queryKey: ["get-education", eduId],
    queryFn: () => educationByIdAction(eduId),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });

  useEffect(() => {
    if (data) {
      form.reset({
        qualification: data.qualification || "",
        collegeName: data.collegeName || "",
        duration: data.duration || "",
        gpa: data.gpa || "",
        achievement: data.achievement || "",
        isPublished: data.isPublished || false,
      });
    }
  }, [data, form]);

  if (isLoading) {
    return <div>Loading... please wait</div>;
  }

  async function onSubmit(values: z.infer<typeof educationSchema>) {
    try {
      const response = await updateEducationAction(eduId, {
        ...values,
      });

      if (!response) {
        toast({
          title: "🚨 Education update failed",
        });
        return;
      }

      toast({
        title: "✅ Education updated successfully!",
      });
      router.push("/cms/about");
    } catch (error) {
      form.reset();
      console.error("Error updating education:", error);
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
              <FormDescription>Enter your qualification.</FormDescription>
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
              <FormDescription>Enter the name of the college.</FormDescription>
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
                <Input placeholder="Duration" {...field} />
              </FormControl>
              <FormDescription>
                Enter the duration of your education.
              </FormDescription>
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
                <Input placeholder="GPA" {...field} />
              </FormControl>
              <FormDescription>Enter your GPA.</FormDescription>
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
                <Input placeholder="Achievement" {...field} />
              </FormControl>
              <FormDescription>
                Enter any achievements during your education.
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

        <Button type="submit">Update Education</Button>
      </form>
    </Form>
  );
}
