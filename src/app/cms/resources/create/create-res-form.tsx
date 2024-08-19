"use client";

import { useForm, useFieldArray } from "react-hook-form";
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
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { createResourceAction } from "./_actions";
import { createResourceSchema } from "../../_validations/validations";
import { useCallback } from "react";
import FileUploadWrapper from "../../_components/file-upload-wrapper";

export default function CreateResourceForm() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof createResourceSchema>>({
    resolver: zodResolver(createResourceSchema),
    defaultValues: {
      tagName: "",
      tagImg: "",
      resourceLinks: [{ resourceName: "", resourceLink: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "resourceLinks",
  });

  const handleFileUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue("tagImg", fileUrl || "");
    },
    [form]
  );

  async function onSubmit(values: z.infer<typeof createResourceSchema>) {
    console.log("🚀 ~ onSubmit ~ values:", values);
    try {
      const response = await createResourceAction(values);

      if (!response) {
        toast({
          title: "🚨 Resource creation failed",
        });
        return;
      }

      toast({
        title: "✅ Resource created successfully!",
      });
      router.push("/cms/resources");
    } catch (error) {
      form.reset();
      console.error("Error creating resource:", error);
    }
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

        <Button type="submit">Create Resource</Button>
      </form>
    </Form>
  );
}
