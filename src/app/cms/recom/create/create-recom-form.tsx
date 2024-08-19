"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { createRecommendationAction } from "./_actions";
import { recommendationSchema } from "../../_validations/validations";
import { useCallback } from "react";
import FileUploadWrapper from "../../_components/file-upload-wrapper";

export default function CreateRecommendationForm() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof recommendationSchema>>({
    resolver: zodResolver(recommendationSchema),
    defaultValues: {
      recommendersName: "",
      recommendersImg: "",
      recommendersPosition: "",
      recommendersSocialLink: "",
      recommendersReview: "",
    },
  });

  const handleFileUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue("recommendersImg", fileUrl || "");
    },
    [form]
  );

  async function onSubmit(values: z.infer<typeof recommendationSchema>) {
    console.log("🚀 ~ onSubmit ~ values:", values);
    try {
      const response = await createRecommendationAction(values);

      if (!response) {
        toast({
          title: "🚨 Recommendation creation failed",
        });
        return;
      }

      toast({
        title: "✅ Recommendation created successfully!",
      });
      router.push("/cms/recom");
    } catch (error) {
      form.reset();
      console.error("Error creating recommendation:", error);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="recommendersName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Recommender's Name</FormLabel>
              <FormControl>
                <Input placeholder="Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="recommendersPosition"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Recommender's Position</FormLabel>
              <FormControl>
                <Input placeholder="Position" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="recommendersSocialLink"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Recommender's Social Link</FormLabel>
              <FormControl>
                <Input placeholder="Social Link" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="recommendersReview"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Recommender's Review</FormLabel>
              <FormControl>
                <Input placeholder="Review" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="recommendersImg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Upload Recommender's Image</FormLabel>
              <FormControl>
                <FileUploadWrapper
                  onFileUpload={handleFileUpload}
                  alreadyUploadedImg={field.value}
                />
              </FormControl>
              <FormDescription>
                Upload the recommender's image here.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Create Recommendation</Button>
      </form>
    </Form>
  );
}
