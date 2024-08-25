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
import { useCallback, useEffect } from "react";

import { useQuery } from "@tanstack/react-query";
import { appSchema } from "@/app/cms/_validations/validations";
import FileUploadWrapper from "@/app/cms/_components/file-upload-wrapper";
import { appByIdAction, updateAppAction } from "./_actions";

type AppFormProps = {
  appId: string;
};

export default function UpdateAppForm({ appId }: AppFormProps) {
  const form = useForm<z.infer<typeof appSchema>>({
    resolver: zodResolver(appSchema),
    defaultValues: {
      appName: "",
      appDesc: "",
      appImg: "",
      isPublished: true,
    },
  });

  // Initialize toast and router hooks
  const { toast } = useToast();
  const router = useRouter();

  // Fetch app data by ID
  const { data, isLoading } = useQuery({
    queryKey: ["get-app", appId],
    queryFn: () => appByIdAction(appId),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });

  // Update form values when data is fetched
  useEffect(() => {
    if (data) {
      form.reset({
        appName: data.appName || "",
        appDesc: data.appDesc || "",
        appImg: data.appImg || "",
        isPublished: data.isPublished || false,
      });
    }
  }, [data, form]);

  // Handle file upload and update the form field
  const handleFileUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue("appImg", fileUrl || "");
    },
    [form],
  );

  // Handle form submission
  async function onSubmit(values: z.infer<typeof appSchema>) {
    try {
      const response = await updateAppAction(appId, {
        ...values,
        appImg: values.appImg || "",
      });

      if (!response) {
        toast({
          title: "🚨 App update failed",
        });
        return;
      }

      toast({
        title: "✅ App updated successfully!",
      });
      router.push("/cms/setup");
    } catch (error) {
      form.reset();
      console.error("Error updating app:", error);
    }
  }

  // Display loading state if data is still being fetched
  if (isLoading) {
    return <div>Loading... please wait</div>;
  }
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
                <Input placeholder="App Name" {...field} />
              </FormControl>
              <FormDescription>Enter the name of the app.</FormDescription>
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
                <Input placeholder="App Description" {...field} />
              </FormControl>
              <FormDescription>
                Enter a brief description of the app.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="appImg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Upload App Image</FormLabel>
              <FormControl>
                <FileUploadWrapper
                  onFileUpload={handleFileUpload}
                  alreadyUploadedImg={data?.appImg || ""}
                />
              </FormControl>
              <FormDescription>Upload your app image here.</FormDescription>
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
              <FormDescription>Check if the app is published.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Update App</Button>
      </form>
    </Form>
  );
}
