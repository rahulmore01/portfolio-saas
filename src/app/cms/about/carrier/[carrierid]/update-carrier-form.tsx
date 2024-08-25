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
import { careerSchema } from "@/app/cms/_validations/validations";
import { careerByIdAction, updateCareerAction } from "./_actions";

type UpdateProfessionalCareerFormProps = {
  carrierId: string;
};

export default function UpdateCareerForm({
  carrierId,
}: UpdateProfessionalCareerFormProps) {
  const { toast } = useToast();
  const router = useRouter();

  const { data, isLoading } = useQuery({
    queryKey: ["get-professional-career", carrierId],
    queryFn: () => careerByIdAction(carrierId),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });
  const form = useForm<z.infer<typeof careerSchema>>({
    resolver: zodResolver(careerSchema),
    defaultValues: {
      orgName: "",
      positionInOrg: "",
      duration: "",
      workLocation: "",
      isPublished: false,
    },
  });

  useEffect(() => {
    if (data) {
      form.reset({
        orgName: data.orgName || "",
        positionInOrg: data.positionInOrg || "",
        duration: data.duration || "",
        workLocation: data.workLocation || "",
        isPublished: data.isPublished || false,
      });
    }
  }, [data, form]);

  async function onSubmit(values: z.infer<typeof careerSchema>) {
    console.log("🚀 ~ onSubmit ~ values:", values);
    try {
      const response = await updateCareerAction(carrierId, {
        ...values,
      });

      if (!response) {
        toast({
          title: "🚨 Professional Career update failed",
        });
        return;
      }

      toast({
        title: "✅ Professional Career updated successfully!",
      });
      router.push("/cms/about");
    } catch (error) {
      form.reset();
      console.error("Error updating professional career:", error);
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
          name="orgName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Organization Name</FormLabel>
              <FormControl>
                <Input placeholder="Organization Name" {...field} />
              </FormControl>
              <FormDescription>
                Enter the name of the organization.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="positionInOrg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Position in Organization</FormLabel>
              <FormControl>
                <Input placeholder="Position in Organization" {...field} />
              </FormControl>
              <FormDescription>
                Enter your position in the organization.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="duration"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Duration</FormLabel>
              <FormControl>
                <Input placeholder="Duration" {...field} />
              </FormControl>
              <FormDescription>
                Enter the duration of your role.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="workLocation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Work Location</FormLabel>
              <FormControl>
                <Input placeholder="Work Location" {...field} />
              </FormControl>
              <FormDescription>
                Enter the location where you worked.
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
                Check if the professional career is published.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Update Professional Career</Button>
      </form>
    </Form>
  );
}
