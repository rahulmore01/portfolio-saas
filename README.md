<!-- for multi tenent means multi user authenticated app use permissions instead of role -->

<Protect> - https://clerk.com/docs/components/protect

rbac-https://clerk.com/docs/guides/basic-rbac

Notes for server actions--

server action is a function, server comp is function with jsx

1-server actions are for mutating data like post req, eg.. update cart, submit form.

2-actions are not for fetching data ?--> server actions use only POST req, so best practice is dont use server actions to fetch data.

3- by default every .tsx/.jsx file is and server component

4- to make .ts/.js file as server action, use "use server at the top of it."

5- u can call server action in client comp. making onSubmit/onClick function as async.

6- "if action is not working", not getting hit try adding server side type checking, and first check client side type checking using zod

7- Warning: A component is changing an uncontrolled input to be controlled. this happens if u dont have default values initilised.

<!-- UNCONTROLLED -->

  <!-- const form = useForm<z.infer<typeof recommendationSchema>>({
    resolver: zodResolver(recommendationSchema),
  }); -->

  <!-- CONTROLLED AND RECOMMENDED -->

  <!-- const form = useForm<z.infer<typeof recommendationSchema>>({
     resolver: zodResolver(recommendationSchema),
     defaultValues: {
       recommendersName: "",
       recommendersImg: "",
       recommendersPosition: "",
       recommendersSocialLink: "",
       recommendersReview: "",
    },
   }); -->

<!-- ------------------------------------------------------------------------------------- -->

while making a server action call in client compo.

in server action- at top add a auth check + at the end revalidate path.
in client comp- at top add a client side auth check + at the end form.reset()

<!-- -------------------------------------------------------------------------- -->

In our proj, we will use tenstack query + server fetching functions more in (portfolio) folder as we are fetching data there.

WHY TENSTACK QUERY-- so after mutating data ui doesnt get refreshed as its cashed, so for revalidating the ui we use "revalidatePath(/)".

PROBLEM- but when there is an update in db by other user, supose there were 2 blogs and other user added 1 now total 3 blogs in db but you have cashed result of 2 , u cant get 3rd blog until u refresh page. and as other user create the blog his ui path will be revalidated to he'll se the 3 blogs. but u cant untill u refresh page, as nextjs cashed ur result as 2 blog. But tenstack query can help refetch that data and update ui by update cache.

---

crediting--
<a href="https://www.flaticon.com/free-icons/letter-r" title="letter r icons">Letter r icons created by Shuvo.Das - Flaticon</a>

=======================================================update blog form with mutiselect

<!-- "use client";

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
import { useQuery } from "@tanstack/react-query";
import { blogById, updateBlogAction } from "./\_actions";
import { useEffect, useState } from "react";
import { Tag, TagInput } from "emblor";

const blogSchema = z.object({
title: z.string().min(1, "Title is required"),
description: z.string().min(1, "Description is required"),
tags: z
.array(
z.object({
id: z.string(),
text: z.string(),
})
)
.min(1, "At least one tag is required"),
views: z.string().min(1, "Views are required"),
articleLink: z.string().url("Please enter a valid URL"),
publishingDate: z.string().transform((date) => `${date}T00:00:00Z`),
isPublished: z.boolean(),
});

type BlogFormProps = {
blogid: string;
};

export default function UpdateBlogForm({ blogid }: BlogFormProps) {
const { toast } = useToast();
const router = useRouter();
const { data, isLoading } = useQuery({
queryKey: ["get-blog", blogid],
queryFn: () => blogById(blogid),
});

const form = useForm<z.infer<typeof blogSchema>>({
resolver: zodResolver(blogSchema),
defaultValues: {
title: "",
description: "",
tags: [],
views: "",
articleLink: "",
publishingDate: "",
isPublished: false,
},
});

const [tags, setTags] = useState<Tag[]>([]);
console.log("🚀 ~ UpdateBlogForm ~ tags:", tags);
const [activeTagIndex, setActiveTagIndex] = useState<number | null>(null);

useEffect(() => {
if (data) {
const formattedTags: Tag[] = data.tags.map((tag) => ({
id: tag,
text: tag,
}));
setTags(formattedTags); // Set tags state
console.log("formattedTags", formattedTags);
form.reset({
title: data.title || "",
description: data.description || "",
tags: formattedTags, // Use Tag[] for setting the form default values
views: data.views || "",
articleLink: data.articleLink || "",
publishingDate: data.publishingDate
? new Date(data.publishingDate).toISOString().split("T")[0]
: "",
isPublished: data.isPublished || false,
});
}
}, [data, form]);

if (isLoading) {
return <div>Loading...</div>;
}

async function onSubmit(values: z.infer<typeof blogSchema>) {
try {
// Transform the tags array from an array of objects to an array of strings
const transformedValues = {
...values,
tags: tags.map((tag) => tag.text), // Use the latest state for tags
};
console.log("🚀 ~ onSubmit ~ transformedValues:", transformedValues);

      const response = await updateBlogAction(blogid, transformedValues);
      if (!response) {
        toast({
          title: "🚨 Updating Blog failed",
        });
        return;
      }
      toast({
        title: "✅ Blog updated successfully!",
      });

      router.push("/cms/blogs");
    } catch (error) {
      toast({ title: " ❌ Failed to update blog.", variant: "destructive" });
    }

}
return (
<>
<h1 className="text-red-400">blog id: {blogid}</h1>
<Form {...form}>
<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
<FormField
control={form.control}
name="title"
render={({ field }) => (
<FormItem>
<FormLabel>Title</FormLabel>
<FormControl>
<Input placeholder="Blog Title" {...field} />
</FormControl>
<FormDescription>
Enter the title of the blog post.
</FormDescription>
<FormMessage />
</FormItem>
)}
/>

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Input placeholder="Blog Description" {...field} />
                </FormControl>
                <FormDescription>
                  Provide a brief description of the blog post.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="tags"
            render={() => (
              <FormItem>
                <FormLabel>Tags</FormLabel>
                <FormControl>
                  <TagInput
                    tags={tags}
                    setTags={(newTags) => {
                      const updatedTags = Array.isArray(newTags)
                        ? newTags
                        : tags;
                      setTags(updatedTags);
                    }}
                    activeTagIndex={activeTagIndex}
                    setActiveTagIndex={setActiveTagIndex}
                  />
                </FormControl>
                <FormDescription>
                  Add relevant tags to the blog post.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="views"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Views</FormLabel>
                <FormControl>
                  <Input placeholder="Total Views" {...field} />
                </FormControl>
                <FormDescription>Enter the total views.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="articleLink"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Article Link</FormLabel>
                <FormControl>
                  <Input
                    type="url"
                    placeholder="Enter Medium link"
                    {...field}
                  />
                </FormControl>
                <FormDescription>Provide the article link.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="publishingDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Publishing Date</FormLabel>
                <FormControl>
                  <Input type="date" placeholder="Publishing Date" {...field} />
                </FormControl>
                <FormDescription>Select the publishing date.</FormDescription>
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
                  Check if the blog post is published.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit">Update Blog</Button>
        </form>
      </Form>
    </>

);
}
 -->

import { TbBrandReact } from "react-icons/tb";
import { FaHtml5 } from "react-icons/fa6";
import { BiLogoTailwindCss } from "react-icons/bi
import { FaJsSquare } from "react-icons/fa";
import { IoLogoNodejs } from "react-icons/io5";
import { BiLogoTypescript } from "react-icons/bi";
import { SiShadcnui } from "react-icons/si";
import { SiMaterialdesign } from "react-icons/si";
import { SiClerk } from "react-icons/si";
import { SiAuth0 } from "react-icons/si";
import { SiJsonwebtokens } from "react-icons/si";
import { SiLucia } from "react-icons/si";
import { SiPnpm } from "react-icons/si";
import { RiNpmjsFill } from "react-icons/ri";
import { SiExpress } from "react-icons/si";
import { RiSupabaseFill } from "react-icons/ri";
import { SiMongodb } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { CgFormatCenter } from "react-icons/cg";
import { TbBrandRedux } from "react-icons/tb";
import { SiReactquery } from "react-icons/si";
import { SiAxios } from "react-icons/si";
import { IoLogoFigma } from "react-icons/io5";
import { SiFramer } from "react-icons/si";
import { GoTypography } from "react-icons/go";
import { TbBrandFramerMotion } from "react-icons/tb";
import { FaWandMagicSparkles } from "react-icons/fa6";
import { RiNextjsFill } from "react-icons/ri";
import { FaServer } from "react-icons/fa";
import { SiPrisma } from "react-icons/si";
import { SiDrizzle } from "react-icons/si";
import { SiMongoose } from "react-icons/si";
import { BiSolidCloudUpload } from "react-icons/bi";
import { FaCcStripe } from "react-icons/fa";
import { SiSocketdotio } from "react-icons/si";
import { SiMockserviceworker } from "react-icons/si";
import { PiWebhooksLogoBold } from "react-icons/pi";
import { TbSeo } from "react-icons/tb";
import { DiGoogleAnalytics } from "react-icons/di";
import { AiFillOpenAI } from "react-icons/ai";

<!-- profile -->

import { MdExplore } from "react-icons/md";

<!-- app -->

import { AiOutlineAppstore } from "react-icons/ai";
import { ImBlog } from "react-icons/im";

<!-- shop -->

import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { IoDiamondOutline } from "react-icons/io5";
import { TbStack2 } from "react-icons/tb";

<!-- -----------------------duotone -->

import { AiTwotoneHome } from "react-icons/ai";
import { PiUserDuotone } from "react-icons/pi";

import { PiShoppingCartSimpleDuotone } from "react-icons/pi";
import { PiShoppingBagDuotone } from "react-icons/pi";

import { PiDesktopDuotone } from "react-icons/pi";
import { PiMonitorDuotone } from "react-icons/pi";
import { PiAppWindowDuotone } from "react-icons/pi";

<!-- blog -->

import { PiArticleDuotone } from "react-icons/pi";

<!-- resources -->

import { PiBookmarksDuotone } from "react-icons/pi";
import { PiBookmarkDuotone } from "react-icons/pi";

<!-- contact -->

import { AiTwotoneMail } from "react-icons/ai";
