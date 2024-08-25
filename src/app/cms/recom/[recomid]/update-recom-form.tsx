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
import { updateRecommendationAction } from "./_actions";
import { useEffect, useCallback } from "react";
import FileUploadWrapper from "@/app/cms/_components/file-upload-wrapper";
import { recommendationSchema } from "../../_validations/validations";
import { getRecommendationById } from "@/utils/queries/protected/get-recom-by-id";
import { useQuery } from "@tanstack/react-query";

type UpdateRecommendationFormProps = {
  recomId: string;
};

export default function UpdateRecommendationForm({
  recomId,
}: UpdateRecommendationFormProps) {
  const { toast } = useToast();
  const router = useRouter();

  const { data: recomData } = useQuery({
    queryKey: ["recommendation", recomId],
    queryFn: () => getRecommendationById(recomId),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });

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

  useEffect(() => {
    if (recomData) {
      form.reset({
        recommendersName: recomData.recommendersName || "",
        recommendersImg: recomData.recommendersImg || "",
        recommendersPosition: recomData.recommendersPosition || "",
        recommendersSocialLink: recomData.recommendersSocialLink || "",
        recommendersReview: recomData.recommendersReview || ",",
      });
    }
  }, [recomData, form]);

  const handleFileUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue("recommendersImg", fileUrl || "");
    },
    [form],
  );

  async function onSubmit(values: z.infer<typeof recommendationSchema>) {
    try {
      const response = await updateRecommendationAction(recomId, values);

      if (!response) {
        toast({
          title: "🚨 Recommendation update failed",
        });
        return;
      }

      toast({
        title: "✅ Recommendation updated successfully!",
      });
      router.push("/cms/recom");
    } catch (error) {
      toast({
        title: "🚨 Error updating recommendation",
        description:
          error instanceof Error ? error.message : "Unknown error occurred",
      });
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
              <FormLabel>Recommender's Image</FormLabel>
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

        <Button type="submit">Update Recommendation</Button>
      </form>
    </Form>
  );
}
