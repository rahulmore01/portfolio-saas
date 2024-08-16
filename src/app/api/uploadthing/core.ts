import { checkRole } from "@/utils/auth/roles";
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";

const f = createUploadthing();

export const ourFileRouter = {
  imageUploader: f({ image: { maxFileSize: "4MB" } })
    .middleware(async ({ req }) => {
      const user = checkRole("admin");
      if (!user) throw new UploadThingError("Unauthorized");
      //   checkRole returns true or false
      return {};
    })
    .onUploadComplete(async ({ file }) => {
      // console.log("Upload complete for userId:", metadata);
      console.log("upload complete --> file url:", file.url);
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
