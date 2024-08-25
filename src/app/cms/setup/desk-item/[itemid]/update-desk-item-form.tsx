"use client";

import React, { useCallback, useEffect } from "react";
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
import FileUploadWrapper from "@/app/cms/_components/file-upload-wrapper";
import { useToast } from "@/components/ui/use-toast";
import { deskItemSchema } from "@/app/cms/_validations/validations";
import { useQuery } from "@tanstack/react-query";
import { deskItemByIdAction, updateDeskItemAction } from "./_actions";

type DeskItemFormProps = {
  deskItemId: string;
};

export default function UpdateDeskItemsForm({ deskItemId }: DeskItemFormProps) {
  const form = useForm<z.infer<typeof deskItemSchema>>({
    resolver: zodResolver(deskItemSchema),
    defaultValues: {
      accessoryName: "",
      accessoryImg: "",
      isPublished: true,
    },
  });

  const { toast } = useToast();
  const router = useRouter();

  const { data, isLoading } = useQuery({
    queryKey: ["get-desk-item", deskItemId],
    queryFn: () => deskItemByIdAction(deskItemId),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });

  useEffect(() => {
    if (data) {
      form.reset({
        accessoryName: data.accessoryName || "",
        accessoryImg: data.accessoryImg || "",
        isPublished: data.isPublished || false,
      });
    }
  }, [data, form]);

  const handleFileUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue("accessoryImg", fileUrl || "");
    },
    [form],
  );

  async function onSubmit(values: z.infer<typeof deskItemSchema>) {
    try {
      const response = await updateDeskItemAction(deskItemId, {
        ...values,
        accessoryImg: values.accessoryImg || "",
      });

      if (!response) {
        toast({
          title: "🚨 Desk item update failed",
        });
        return;
      }

      toast({
        title: "✅ Desk item updated successfully!",
      });
      router.push("/cms/setup");
    } catch (error) {
      form.reset();
      console.error("Error updating desk item:", error);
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
          name="accessoryName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Item Name</FormLabel>
              <FormControl>
                <Input placeholder="Item Name" {...field} />
              </FormControl>
              <FormDescription>
                Enter the name of the desk item.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="accessoryImg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Upload Item Image</FormLabel>
              <FormControl>
                <FileUploadWrapper
                  onFileUpload={handleFileUpload}
                  alreadyUploadedImg={data?.accessoryImg || ""}
                />
              </FormControl>
              <FormDescription>
                Upload your desk item image here.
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
              <FormLabel>Is Available</FormLabel>
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <FormDescription>
                Check if the desk item is available.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Update Desk Item</Button>
      </form>
    </Form>
  );
}
