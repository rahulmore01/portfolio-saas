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
