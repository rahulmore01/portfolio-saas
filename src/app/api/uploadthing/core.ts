import { checkRole } from "@/utils/auth/roles";
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";

const f = createUploadthing();

export const ourFileRouter = {
  // for img uploads
  imageUploader: f({ image: { maxFileSize: "4MB" } })
    .middleware(async ({ req }) => {
      const user = checkRole("admin");
      if (!user) throw new UploadThingError("Unauthorized");
      //   checkRole returns true or false
      return {};
    })
    .onUploadComplete(async ({ file }) => {
      console.log("Image upload complete --> img url:", file.url);
    }),
  // for gif uploads
  gifUploader: f({ image: { maxFileSize: "32MB" } })
    .middleware(async ({ req }) => {
      const user = checkRole("admin");
      if (!user) throw new UploadThingError("Unauthorized");
      return {};
    })
    .onUploadComplete(async ({ file }) => {
      // console.log("Upload complete for userId:", metadata);
      console.log("upload complete --> gif url:", file.url);
    }),
  // for pdf uploads
  pdfUploader: f({ pdf: { maxFileSize: "4MB" } })
    .middleware(async ({ req }) => {
      const user = checkRole("admin");
      if (!user) throw new UploadThingError("Unauthorized");
      return {};
    })
    .onUploadComplete(async ({ file }) => {
      // console.log("Upload complete for userId:", metadata);
      console.log("upload complete --> pdf url:", file.url);
    }),
  // // for video uploads
  // videoUploader: f({ video: { maxFileSize: "32MB" } })
  //   .middleware(async ({ req }) => {
  //     const user = checkRole("admin");
  //     if (!user) throw new UploadThingError("Unauthorized");
  //     return {};
  //   })
  //   .onUploadComplete(async ({ file }) => {
  //     // console.log("Upload complete for userId:", metadata);
  //     console.log("upload complete --> video url:", file.url);
  //   }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
