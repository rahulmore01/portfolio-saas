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
import { qualitySchema } from "@/app/cms/_validations/validations";
import { qualityByIdAction, updateQualityAction } from "./_actions";

type UpdateQualityFormProps = {
  qualityId: string;
};

export default function UpdateQualityForm({
  qualityId,
}: UpdateQualityFormProps) {
  const form = useForm<z.infer<typeof qualitySchema>>({
    resolver: zodResolver(qualitySchema),
    defaultValues: {
      qualityName: "",
      qualityDesc: "",
      isPublished: false,
    },
  });

  const { toast } = useToast();
  const router = useRouter();

  const { data, isLoading } = useQuery({
    queryKey: ["get-quality", qualityId],
    queryFn: () => qualityByIdAction(qualityId),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });

  useEffect(() => {
    if (data) {
      form.reset({
        qualityName: data.qualityName || "",
        qualityDesc: data.qualityDesc || "",
        isPublished: data.isPublished || false,
      });
    }
  }, [data, form]);

  async function onSubmit(values: z.infer<typeof qualitySchema>) {
    try {
      const response = await updateQualityAction(qualityId, {
        ...values,
      });

      if (!response) {
        toast({
          title: "🚨 Quality update failed",
        });
        return;
      }

      toast({
        title: "✅ Quality updated successfully!",
      });
      router.push("/cms/about");
    } catch (error) {
      form.reset();
      console.error("Error updating quality:", error);
    }
  }
  if (isLoading) {
    return <div>Loading... please wait</div>;
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="qualityName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Quality Name</FormLabel>
              <FormControl>
                <Input placeholder="Quality Name" {...field} />
              </FormControl>
              <FormDescription>Enter the name of the quality.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="qualityDesc"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Quality Description</FormLabel>
              <FormControl>
                <Input placeholder="Quality Description" {...field} />
              </FormControl>
              <FormDescription>
                Enter a description of the quality.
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
                Check if the quality is published.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Update Quality</Button>
      </form>
    </Form>
  );
}
