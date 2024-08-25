"use client";
import { useCallback, useEffect } from "react";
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
import { adminProfileSchema } from "../../_validations/validations";
import { updateAdminProfileAction } from "./_actions";
import { getAdminProfileById } from "@/utils/queries/protected/get-admin-profile-by-id";
import { useQuery } from "@tanstack/react-query";
import { Checkbox } from "@/components/ui/checkbox";

type UpdateAdminProfileFormProps = {
  profileId: string;
};

export default function UpdateAdminProfileForm({
  profileId,
}: UpdateAdminProfileFormProps) {
  const { toast } = useToast();
  const router = useRouter();

  const { data: adminData, isLoading } = useQuery({
    queryKey: ["admin", profileId],
    queryFn: () => getAdminProfileById(profileId),
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });

  const form = useForm<z.infer<typeof adminProfileSchema>>({
    resolver: zodResolver(adminProfileSchema),
    defaultValues: {
      adminName: "",
      adminBio: "",
      adminLocation: "",
      adminImg: "",
      adminStatus: true,
      adminOccupation: "",
      adminResume: "",
      adminSocials: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "adminSocials",
  });

  useEffect(() => {
    if (adminData) {
      form.reset({
        adminName: adminData.adminName || "",
        adminBio: adminData.adminBio || "",
        adminLocation: adminData.adminLocation || "",
        adminImg: adminData.adminImg || "",
        adminStatus: adminData.adminStatus ?? true,
        adminOccupation: adminData.adminOccupation || "",
        adminResume: adminData.adminResume || "",
        adminSocials:
          adminData.adminSocials.map(
            (social: {
              id: string;
              socialHandleName: string;
              socialHandleLink: string;
              socialHandleImg: string;
              isPublished: boolean;
            }) => ({
              id: social.id || "",
              socialHandleName: social.socialHandleName || "",
              socialHandleLink: social.socialHandleLink || "",
              socialHandleImg: social.socialHandleImg || "",
              isPublished: social.isPublished || true,
            }),
          ) || [],
      });
    }
  }, [adminData, form]);

  const handleFileUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue("adminImg", fileUrl || "");
    },
    [form],
  );

  const handlePDFUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue("adminResume", fileUrl || "");
    },
    [form],
  );

  const handleSocialFileUpload = useCallback(
    (index: number, fileUrl: string) => {
      console.log(`Uploading for index ${index}: ${fileUrl}`);
      form.setValue(`adminSocials.${index}.socialHandleImg`, fileUrl || "");
      console.log("Current form values:", form.getValues());
    },
    [form],
  );

  async function onSubmit(values: z.infer<typeof adminProfileSchema>) {
    // console.log("🚀 ~ onSubmit ~ values:", values);
    try {
      const response = await updateAdminProfileAction(profileId, values);
      if (!response) {
        toast({
          title: "🚨 Admin profile update failed",
        });
        return;
      }

      toast({
        title: "✅ Admin profile updated successfully!",
      });
      router.push("/cms/admin-profile");
    } catch (error) {
      console.error("Error updating admin profile:", error);
      toast({
        title: "🚨 Error updating admin profile",
        description:
          error instanceof Error ? error.message : "Unknown error occurred",
      });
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
          name="adminName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Admin Name</FormLabel>
              <FormControl>
                <Input placeholder="Admin Name" {...field} />
              </FormControl>
              <FormDescription>Enter the admin's full name.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="adminBio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Admin Bio</FormLabel>
              <FormControl>
                <Input placeholder="Admin Bio" {...field} />
              </FormControl>
              <FormDescription>Enter a brief bio of the admin.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="adminLocation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Admin Location</FormLabel>
              <FormControl>
                <Input placeholder="Admin Location" {...field} />
              </FormControl>
              <FormDescription>
                Enter the admin's current location.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="adminImg"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Admin img</FormLabel>
              <FormControl>
                <FileUploadWrapper
                  onFileUpload={handleFileUpload}
                  alreadyUploadedImg={field.value}
                />
              </FormControl>
              <FormDescription>Upload your Admin img here.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="adminOccupation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Admin Occupation</FormLabel>
              <FormControl>
                <Input placeholder="Admin Occupation" {...field} />
              </FormControl>
              <FormDescription>
                Enter the admin's current occupation.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="adminResume"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Admin Resume Link</FormLabel>
              <FormControl>
                <FileUploadWrapper
                  onFileUpload={handlePDFUpload}
                  alreadyUploadedPDF={field.value}
                />
              </FormControl>
              <FormDescription>Upload your resume here.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="adminStatus"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Admin Status</FormLabel>
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <FormDescription>
                Check if the admin is currently active.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="space-y-4">
          {form.watch("adminSocials").map((item, index) => (
            <div key={item.socialHandleLink} className="space-y-4">
              <FormField
                control={form.control}
                name={`adminSocials.${index}.socialHandleName`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Social Handle Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Social Handle Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name={`adminSocials.${index}.socialHandleLink`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Social Handle Link</FormLabel>
                    <FormControl>
                      <Input placeholder="Social Handle URL" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={`adminSocials.${index}.socialHandleImg`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Upload social media logo {index}</FormLabel>
                    <FormControl>
                      <FileUploadWrapper
                        index={index}
                        onFileUpload={(index: number, fileUrl: string) =>
                          handleSocialFileUpload(index, fileUrl)
                        }
                        alreadyUploadedImg={field.value}
                      />
                    </FormControl>
                    <FormDescription>Upload social media logo.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* // <FormItem>
                  //   <FormLabel>Upload social media logo{index}</FormLabel>
                  //   <FormControl>
                  //     <FileUploadWrapper
                  //       onFileUpload={
                  //         const handleSocialFileUpload = useCallback(
                  //           (index: number, fileUrl: string) => {
                  //             console.log(`Uploading for index ${index}: ${fileUrl}`);
                  //             form.setValue(`adminSocials.${index}.socialHandleImg`, fileUrl || "");
                  //             console.log("Current form values:", form.getValues());
                  //           },
                  //           [form],
                  //         );

                  //       }
                  //       alreadyUploadedImg={field.value}
                  //     />
                  //   </FormControl>
                  //   <FormDescription>Upload social media logo.</FormDescription>
                  //   <FormMessage />
                  // </FormItem> */}

              <FormField
                control={form.control}
                name={`adminSocials.${index}.isPublished`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Is Published</FormLabel>
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="button"
                variant="destructive"
                onClick={() => remove(index)}
              >
                Remove Social Handle
              </Button>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            onClick={() =>
              append({
                socialHandleName: "",
                socialHandleLink: "",
                socialHandleImg: "",
                isPublished: true,
              })
            }
          >
            Add Social Handle
          </Button>
        </div>

        <Button type="submit" className="w-full">
          Update Admin Profile
        </Button>
      </form>
    </Form>
  );
}
