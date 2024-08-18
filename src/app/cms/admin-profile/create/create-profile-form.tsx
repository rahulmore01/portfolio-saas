"use client";
import React, { useCallback } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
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
import FileUploadWrapper from "../../_components/file-upload-wrapper";
import { adminProfileSchema } from "../../_validations/validations";
import { createAdminProfileAction } from "./_actions";

type SocialHandleInputProps = {
  index: number;
  control: any;
  remove: (index: number) => void;
  onFileUpload: (index: number, fileUrl: string) => void;
};

const SocialHandleInput: React.FC<SocialHandleInputProps> = React.memo(
  ({ index, control, remove, onFileUpload }) => {
    return (
      <div className="space-y-2">
        <Controller
          name={`adminSocials.${index}.socialHandleName`}
          control={control}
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

        <Controller
          name={`adminSocials.${index}.socialHandleLink`}
          control={control}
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

        <Controller
          name={`adminSocials.${index}.socialHandleImg`}
          control={control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Upload social media logo</FormLabel>
              <FormControl>
                <FileUploadWrapper
                  onFileUpload={(fileIndex, fileUrl) => {
                    onFileUpload(index, fileUrl);
                    field.onChange(fileUrl);
                  }}
                  alreadyUploadedImg={field.value}
                />
              </FormControl>
              <FormDescription>Upload social media logo.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Controller
          name={`adminSocials.${index}.isPublished`}
          control={control}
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
    );
  }
);
SocialHandleInput.displayName = "SocialHandleInput";

type AdminProfileFormProps = {
  defaultValues?: Partial<z.infer<typeof adminProfileSchema>>;
};

export default function CreateAdminProfileForm({
  defaultValues,
}: AdminProfileFormProps) {
  const form = useForm<z.infer<typeof adminProfileSchema>>({
    resolver: zodResolver(adminProfileSchema),
    defaultValues: defaultValues || {
      adminName: "",
      adminBio: "",
      adminLocation: "",
      adminImg: "",
      adminStatus: false,
      adminOccupation: "",
      adminResume: "",
      adminSocials: [
        {
          socialHandleName: "",
          socialHandleImg: "",
          socialHandleLink: "",
          isPublished: false,
        },
      ],
    },
  });

  const { toast } = useToast();
  const router = useRouter();

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "adminSocials",
  });

  const onSubmit = useCallback(
    async (values: z.infer<typeof adminProfileSchema>) => {
      try {
        console.log("🚀 ~ onSubmit ~ values:", values);

        const response = await createAdminProfileAction(values);
        if (!response) {
          toast({
            title: "🚨 Admin profile creation failed",
          });
          return;
        }
        toast({
          title: "✅ New admin profile created successfully!",
        });

        router.push("/cms/admin-profile");
      } catch (error) {
        console.log("error", error);
        toast({
          title: "🚨 Error creating admin profile",
          description:
            error instanceof Error ? error.message : "Unknown error occurred",
        });
      }
    },
    [toast, router]
  );

  const handleFileUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue("adminImg", fileUrl || "");
    },
    [form]
  );

  const handlePDFUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue("adminResume", fileUrl || "");
    },
    [form]
  );

  const handleSocialFileUpload = useCallback(
    (index: number, fileUrl: string) => {
      form.setValue(`adminSocials.${index}.socialHandleImg`, fileUrl || "");
    },
    [form]
  );

  const addSocialHandle = useCallback(() => {
    append({
      socialHandleName: "",
      socialHandleImg: "",
      socialHandleLink: "",
      isPublished: false,
    });
  }, [append]);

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
          {fields.map((item, index) => (
            <SocialHandleInput
              key={item.id}
              index={index}
              control={form.control}
              remove={remove}
              onFileUpload={handleSocialFileUpload}
            />
          ))}

          <Button type="button" variant="outline" onClick={addSocialHandle}>
            Add Social Handle
          </Button>
        </div>

        <Button type="submit">Create Admin Profile</Button>
      </form>
    </Form>
  );
}
// "use client";
// import { useForm, useFieldArray } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import {
//   Form,
//   FormControl,
//   FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Checkbox } from "@/components/ui/checkbox";
// import { useToast } from "@/components/ui/use-toast";
// import { useRouter } from "next/navigation";
// import { FileUpload } from "@/components/ui/file-upload";
// import { createAdminProfileAction } from "./_actions";
// import FileUploadWrapper from "../../_components/file-upload-wrapper";
// import { adminProfileSchema } from "../../_validations/validations";

// type AdminProfileFormProps = {
//   defaultValues?: Partial<z.infer<typeof adminProfileSchema>>;
// };

// export default function CreateAdminProfileForm({
//   defaultValues,
// }: AdminProfileFormProps) {
//   const form = useForm<z.infer<typeof adminProfileSchema>>({
//     resolver: zodResolver(adminProfileSchema),
//     defaultValues: defaultValues || {
//       adminName: "",
//       adminBio: "",
//       adminLocation: "",
//       adminImg: "",
//       adminStatus: false,
//       adminOccupation: "",
//       adminResume: "",
//       adminSocials: [
//         {
//           socialHandleName: "",
//           socialHandleImg: "",
//           socialHandleLink: "",
//           isPublished: false,
//         },
//       ],
//     },
//   });

//   const { toast } = useToast();
//   const router = useRouter();

//   // for mutilple social media urls
//   const { fields, append, remove } = useFieldArray({
//     control: form.control,
//     name: "adminSocials",
//   });

//   async function onSubmit(values: z.infer<typeof adminProfileSchema>) {
//     try {
//       console.log("🚀 ~ onSubmit ~ values:", values);

//       const response = await createAdminProfileAction(values);
//       if (!response) {
//         toast({
//           title: "🚨 Admin profile creation failed",
//         });
//         return;
//       }
//       toast({
//         title: "✅ New admin profile created successfully!",
//       });

//       router.push("/cms/admin-profile");
//     } catch (error) {
//       // form.reset();
//       console.log("error", error);
//       return error;
//     }
//   }
//   const handleFileUpload = (index: number, fileUrl: string) => {
//     form.setValue("adminImg", fileUrl || "");
//   };
//   // Handles the social media image upload for a specific index in the array
//   const handleSocialFileUpload = (index: number, fileUrl: string) => {
//     form.setValue(`adminSocials.${index}.socialHandleImg`, fileUrl || "");
//   };
//   const handlePDFUpload = (index: number, fileUrl: string) => {
//     form.setValue("adminResume", fileUrl || "");
//   };
//   return (
//     <Form {...form}>
//       <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
//         <FormField
//           control={form.control}
//           name="adminName"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Admin Name</FormLabel>
//               <FormControl>
//                 <Input placeholder="Admin Name" {...field} />
//               </FormControl>
//               <FormDescription>Enter the admin's full name.</FormDescription>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name="adminBio"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Admin Bio</FormLabel>
//               <FormControl>
//                 <Input placeholder="Admin Bio" {...field} />
//               </FormControl>
//               <FormDescription>Enter a brief bio of the admin.</FormDescription>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name="adminLocation"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Admin Location</FormLabel>
//               <FormControl>
//                 <Input placeholder="Admin Location" {...field} />
//               </FormControl>
//               <FormDescription>
//                 Enter the admin's current location.
//               </FormDescription>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name="adminImg"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Admin img</FormLabel>
//               <FormControl>
//                 <FileUploadWrapper onFileUpload={handleFileUpload} />
//               </FormControl>
//               <FormDescription>Upload your Admin img here.</FormDescription>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name="adminOccupation"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Admin Occupation</FormLabel>
//               <FormControl>
//                 <Input placeholder="Admin Occupation" {...field} />
//               </FormControl>
//               <FormDescription>
//                 Enter the admin's current occupation.
//               </FormDescription>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name="adminResume"
//           render={({ field }) => (
//             <FormItem>
//               {" "}
//               <FormLabel>Upload thumbnail</FormLabel>
//               <FormLabel>Admin Resume Link</FormLabel>
//               <FormControl>
//                 <FileUploadWrapper onFileUpload={handlePDFUpload} />
//               </FormControl>
//               <FormDescription>Upload your thumbnail here.</FormDescription>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name="adminStatus"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Admin Status</FormLabel>
//               <FormControl>
//                 <Checkbox
//                   checked={field.value}
//                   onCheckedChange={field.onChange}
//                 />
//               </FormControl>
//               <FormDescription>
//                 Check if the admin is currently active.
//               </FormDescription>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <div className="space-y-4">
//           {fields.map((item, index) => (
//             <div key={item.id} className="space-y-2">
//               <FormField
//                 control={form.control}
//                 name={`adminSocials.${index}.socialHandleName`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Social Handle Name</FormLabel>
//                     <FormControl>
//                       <Input placeholder="Social Handle Name" {...field} />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               <FormField
//                 control={form.control}
//                 name={`adminSocials.${index}.socialHandleLink`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Social Handle Link</FormLabel>
//                     <FormControl>
//                       <Input placeholder="Social Handle URL" {...field} />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//               <FormField
//                 control={form.control}
//                 name={`adminSocials.${index}.socialHandleImg`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Upload social media logo</FormLabel>
//                     <FormControl>
//                       <FileUploadWrapper
//                         onFileUpload={handleSocialFileUpload}
//                       />
//                     </FormControl>
//                     <FormDescription>Upload social media logo.</FormDescription>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//               <FormField
//                 control={form.control}
//                 name={`adminSocials.${index}.isPublished`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Is Published</FormLabel>
//                     <FormControl>
//                       <Checkbox
//                         checked={field.value}
//                         onCheckedChange={field.onChange}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               <Button
//                 type="button"
//                 variant="destructive"
//                 onClick={() => remove(index)}
//               >
//                 Remove Social Handle
//               </Button>
//             </div>
//           ))}

//           <Button
//             type="button"
//             variant="outline"
//             onClick={() =>
//               append({
//                 socialHandleName: "",
//                 socialHandleImg: "",
//                 socialHandleLink: "",
//                 isPublished: false,
//               })
//             }
//           >
//             Add Social Handle
//           </Button>
//         </div>

//         <Button type="submit">Create Admin Profile</Button>
//       </form>
//     </Form>
//   );
// }
