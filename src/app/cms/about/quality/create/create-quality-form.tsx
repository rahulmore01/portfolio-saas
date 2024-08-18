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
import { createQualityAction } from "./_actions";
import { qualitySchema } from "@/app/cms/_validations/validations";

export default function CreateQualityForm() {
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

  async function onSubmit(values: z.infer<typeof qualitySchema>) {
    try {
      const response = await createQualityAction(values);

      if (!response) {
        toast({
          title: "🚨 Quality creation failed",
        });
        return;
      }

      toast({
        title: "✅ Quality created successfully!",
      });

      router.push("/cms/about");
    } catch (error) {
      form.reset();
      console.error("Error creating quality:", error);
    }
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
                Enter a brief description of the quality.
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

        <Button type="submit">Create Quality</Button>
      </form>
    </Form>
  );
}
