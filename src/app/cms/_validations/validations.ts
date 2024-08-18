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
    })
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
