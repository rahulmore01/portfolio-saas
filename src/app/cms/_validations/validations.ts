import { z } from "zod";

export const techStackSchema = z.object({
  techStackName: z.string().min(1, "Technology name is required"),
  techStackImg: z.string().optional(),
  techStackTags: z
    .array(z.string().min(1, "Tag is required"))
    .min(1, "At least one tag is required"),
  isPublished: z.boolean(),
});
