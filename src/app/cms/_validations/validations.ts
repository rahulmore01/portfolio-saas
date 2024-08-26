import { z } from "zod";

export const techStackSchema = z.object({
  techStackName: z.string().min(1, "Technology name is required"),
  techStackImg: z.string().optional(),
  techStackTags: z
    .array(z.string().min(1, "Tag is required"))
    .min(1, "At least one tag is required"),
  isPublished: z.boolean(),
});

export const projectSchema = z.object({
  projectName: z.string().min(1, "Project name is required"),
  projectDesc: z
    .string()
    .min(10, "Project description must be at least 10 characters"),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
  githubLink: z.string().url("Must be a valid URL"),
  liveLink: z.string().url("Must be a valid URL"),
  demoVideoLink: z.string(),
  likes: z.number().nonnegative(),
  thumbnailLink: z.string(),
  isPaid: z.boolean(),
  oldPrice: z.string().refine((val) => /^\d+$/.test(val), {
    message: "oldPrice must contain only numbers",
  }),
  newPrice: z.string().refine((val) => /^\d+$/.test(val), {
    message: "newPrice must contain only numbers",
  }),
  isCompleted: z.boolean(),
  isPublished: z.boolean(),
  publishingDate: z.string(),
});

export const adminProfileSchema = z.object({
  adminName: z.string().min(1, "Admin name is required"),
  adminBio: z.string().min(1, "Admin bio is required"),
  adminLocation: z.string().min(1, "Admin location is required"),
  adminImg: z.string().optional(),
  adminStatus: z.boolean(),
  adminOccupation: z.string().min(1, "Admin occupation is required"),
  adminResume: z.string(),
  adminSocials: z.array(
    z.object({
      socialHandleName: z.string().min(1, "Social handle name is required"),
      socialHandleImg: z.string(),
      socialHandleLink: z.string().url("Invalid URL").min(1, "URL is required"),
      isPublished: z.boolean(),
    }),
  ),
});

export const appSchema = z.object({
  appName: z.string(),
  appDesc: z.string(),
  appImg: z.string().url("Invalid image URL"),
  isPublished: z.boolean(),
});

// Define the schema for the DeskSetup model
export const deskItemSchema = z.object({
  accessoryName: z.string().min(1, "Accessory name is required"),
  accessoryImg: z.string(),
  isPublished: z.boolean(),
});

export const careerSchema = z.object({
  orgName: z.string().min(1, "Organization Name is required"),
  positionInOrg: z.string().min(1, "Position in Organization is required"),
  duration: z.string().min(1, "Duration is required"),
  workLocation: z.string().min(1, "Work Location is required"),
  isPublished: z.boolean(),
});

export const educationSchema = z.object({
  qualification: z.string().min(1, "Qualification is required"),
  collegeName: z.string().min(1, "College Name is required"),
  duration: z.string().min(1, "Duration is required"),
  gpa: z.string().min(1, "GPA is required"),
  achievement: z.string(),
  isPublished: z.boolean(),
});

export const qualitySchema = z.object({
  qualityName: z.string().min(1, "Quality Name is required"),
  qualityDesc: z.string().min(1, "Quality Description is required"),
  isPublished: z.boolean(),
});

export const createResourceSchema = z.object({
  tagName: z.string().min(1, "Tag Name is required"),
  tagImg: z.string().min(1, "Tag Image is required"),
  resourceLinks: z
    .array(
      z.object({
        resourceName: z.string().min(1, "Resource Name is required"),
        resourceLink: z
          .string()
          .url("Invalid URL")
          .min(1, "Resource Link is required"),
      }),
    )
    .min(1, "At least one resource link is required"),
});
const resourceLinkSchema = z.object({
  id: z.string(),
  resourceName: z.string().nonempty("Resource Name is required"),
  resourceLink: z
    .string()
    .nonempty("Resource Link is required")
    .url("Invalid URL"),
});
export const updateResourceSchema = z.object({
  tagName: z.string().nonempty("Tag Name is required"),
  tagImg: z.string().nonempty("Tag Image URL is required"),
  resourceLinks: z.array(resourceLinkSchema),
});

export const blogSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  tags: z
    .array(z.string().min(1, "Tag is required"))
    .min(1, "At least one tag is required"),
  views: z.string().min(1, "Views are required"),
  articleLink: z.string().url("Please enter a valid URL"),
  publishingDate: z.string().transform((date) => `${date}T00:00:00Z`),
  isPublished: z.boolean(),
});

export const recommendationSchema = z.object({
  recommendersName: z.string(),
  recommendersImg: z.string().url("Must be a valid image URL"),
  recommendersPosition: z.string(),
  recommendersSocialLink: z.string().url("Must be a valid URL"),
  recommendersReview: z.string(),
  date: z.date().optional(),
});
