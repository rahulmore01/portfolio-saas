"use client";

import React, { useCallback } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { useRouter } from "next/navigation";
import { createAppAction } from "./_actions";
import FileUploadWrapper from "@/app/cms/_components/file-upload-wrapper";
import { useToast } from "@/components/ui/use-toast";
import { appSchema } from "@/app/cms/_validations/validations";

export default function CreateAppForm() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof appSchema>>({
    resolver: zodResolver(appSchema),
    defaultValues: {
      appName: "",
      appDesc: "",
      appImg: "",
      isPublished: true,
    },
  });

  const handleFileUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue("appImg", fileUrl || "");
    },
    [form]
  );

  const onSubmit = async (values: z.infer<typeof appSchema>) => {
    try {
      console.log("🚀 ~ onSubmit ~ values:", values);

      const response = await createAppAction(
        values.appName,
        values.appDesc,
        values.appImg || "",
        values.isPublished
      );
      if (!response) {
        toast({
          title: "🚨 App creation failed",
        });
        return;
      }
      toast({
        title: "✅ New App created successfully!",
      });
      router.push("/cms/setup"); // Redirect to the apps page after creation
    } catch (error) {
      form.reset();
      console.log("error", error);
      return error;
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="appName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>App Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter app name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="appDesc"
          render={({ field }) => (
            <FormItem>
              <FormLabel>App Description</FormLabel>
              <FormControl>
                <Input placeholder="Enter app description" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="appImg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Upload App Logo</FormLabel>
              <FormControl>
                <FileUploadWrapper onFileUpload={handleFileUpload} />
              </FormControl>
              <FormDescription>Upload your App Logo here.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="isPublished"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Publish App</FormLabel>
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <FormDescription>Check to publish the app.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Create App</Button>
      </form>
    </Form>
  );
}
