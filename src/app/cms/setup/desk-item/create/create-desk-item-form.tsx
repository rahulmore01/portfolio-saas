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
import { createDeskItemAction } from "./_actions";
import FileUploadWrapper from "@/app/cms/_components/file-upload-wrapper";
import { useToast } from "@/components/ui/use-toast";
import { deskItemSchema } from "@/app/cms/_validations/validations";

export default function CreateDeskItemForm() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof deskItemSchema>>({
    resolver: zodResolver(deskItemSchema),
    defaultValues: {
      accessoryName: "",
      accessoryImg: "",
      isPublished: true,
    },
  });

  const handleFileUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue("accessoryImg", fileUrl || "");
    },
    [form]
  );

  const onSubmit = async (values: z.infer<typeof deskItemSchema>) => {
    try {
      console.log("🚀 ~ onSubmit ~ values:", values);

      const response = await createDeskItemAction(
        values.accessoryName,
        values.accessoryImg,
        values.isPublished
      );
      if (!response) {
        toast({
          title: "🚨 Desk item creation failed",
        });
        return;
      }
      toast({
        title: "✅ New desk item created successfully!",
      });
      router.push("/cms/setup"); // Redirect to the desk setup page after creation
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
          name="accessoryName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Accessory Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter accessory name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="accessoryImg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Upload Accessory Image</FormLabel>
              <FormControl>
                <FileUploadWrapper onFileUpload={handleFileUpload} />
              </FormControl>
              <FormDescription>
                Upload your accessory image here.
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
              <FormLabel>Publish Desk Item</FormLabel>
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <FormDescription>Check to publish the desk item.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Create Desk Item</Button>
      </form>
    </Form>
  );
}
