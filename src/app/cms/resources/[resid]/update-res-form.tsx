"use client";

import { useForm, useFieldArray } from "react-hook-form";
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
import FileUploadWrapper from "@/app/cms/_components/file-upload-wrapper";
import { useCallback, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { updateResourceSchema } from "../../_validations/validations";
import { updateResourceAction } from "./_actions";
import { getResourceById } from "@/utils/queries/protected/get-resource-by-id";

type UpdateResourceFormProps = {
  resourceId: string;
};

export default function UpdateResourceForm({
  resourceId,
}: UpdateResourceFormProps) {
  const { toast } = useToast();
  const router = useRouter();

  const { data: resourceData, isLoading } = useQuery({
    queryKey: ["resource", resourceId],
    queryFn: () => getResourceById(resourceId),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });
  // console.log("🚀 ~ resourceData:", resourceData);

  const form = useForm<z.infer<typeof updateResourceSchema>>({
    resolver: zodResolver(updateResourceSchema),
    defaultValues: {
      tagName: "",
      tagImg: "",
      resourceLinks: [],
    },
  });
  // console.log("🚀 ~ form:", form.formState.defaultValues);

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "resourceLinks",
  });

  useEffect(() => {
    if (resourceData) {
      form.reset({
        tagName: resourceData.tagName || "",
        tagImg: resourceData.tagImg || "",
        resourceLinks: resourceData.resources.map(
          (link: { id: any; resourceName: any; resourceLink: any }) => ({
            id: link.id || "",
            resourceName: link.resourceName || "",
            resourceLink: link.resourceLink || "",
          }),
        ),
      });
    }
  }, [resourceData, form]);
  // console.log("🚀 ~ form after clearing:", form.formState.defaultValues);

  const handleFileUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue("tagImg", fileUrl || "");
    },
    [form],
  );

  async function onSubmit(values: z.infer<typeof updateResourceSchema>) {
    console.log("Form submitted", values); // Check if this is logged
    try {
      const response = await updateResourceAction(resourceId, values);
      console.log("🚀 ~ onSubmit ~ response:", response); // Check the response here

      if (!response) {
        toast({
          title: "🚨 Resource update failed",
        });
        return;
      }

      toast({
        title: "✅ Resource updated successfully!",
      });
      router.push("/cms/resources");
    } catch (error) {
      console.error("Error updating resource:", error);
      throw new Error();
    }
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="tagName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tag Name</FormLabel>
              <FormControl>
                <Input placeholder="Tag Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="tagImg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Upload Tag Image</FormLabel>
              <FormControl>
                <FileUploadWrapper
                  onFileUpload={handleFileUpload}
                  alreadyUploadedImg={field.value}
                />
              </FormControl>
              <FormDescription>Upload your tag image here.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {fields.map((field, index) => (
          <div key={field.id} className="space-y-4">
            <FormField
              control={form.control}
              name={`resourceLinks.${index}.resourceName`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Resource Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Resource Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`resourceLinks.${index}.resourceLink`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Resource Link</FormLabel>
                  <FormControl>
                    <Input placeholder="Resource Link" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="button" onClick={() => remove(index)}>
              Remove Resource Link
            </Button>
          </div>
        ))}

        <Button
          type="button"
          onClick={() => append({ id: "", resourceName: "", resourceLink: "" })}
        >
          Add Resource Link
        </Button>

        <Button type="submit">Update Resource</Button>
      </form>
    </Form>
  );
}
