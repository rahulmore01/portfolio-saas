"use client";
import { useState } from "react";
import { FileUpload } from "@/components/ui/file-upload";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/components/ui/use-toast";
import { useUploadThing } from "@/lib/uploadthing";

type FileUploadWrapperProps = {
  onFileUpload: (index: number, fileUrl: string) => void;
  index?: number; // Make index required
  alreadyUploadedImg?: string;
  alreadyUploadedGif?: string;
  alreadyUploadedPDF?: string;
};

export default function FileUploadWrapper({
  onFileUpload,
  index, // No default value needed
  alreadyUploadedImg,
  alreadyUploadedGif,
  alreadyUploadedPDF,
}: FileUploadWrapperProps) {
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const { toast } = useToast();

  const { startUpload: startImageUpload } = useUploadThing("imageUploader", {
    onClientUploadComplete: (data) => {
      if (data && data.length > 0) {
        const uploadedFileUrl = data[0].url;
        onFileUpload(index || 0, uploadedFileUrl); // Use the passed index
        toast({
          title: "✅ Image uploaded successfully!",
        });
        setUploadProgress(0);
      }
    },
    onUploadProgress: (progress) => {
      setUploadProgress(progress * 100);
    },
  });

  const { startUpload: startVideoUpload } = useUploadThing("videoUploader", {
    onClientUploadComplete: (data) => {
      if (data && data.length > 0) {
        const uploadedFileUrl = data[0].url;
        onFileUpload(index || 0, uploadedFileUrl);
        toast({
          title: "✅ GIF uploaded successfully!",
        });
        setUploadProgress(0);
      }
    },
    onUploadProgress: (progress) => {
      setUploadProgress(progress * 100);
    },
  });
  // const { startUpload: startGifUpload } = useUploadThing("gifUploader", {
  //   onClientUploadComplete: (data) => {
  //     if (data && data.length > 0) {
  //       const uploadedFileUrl = data[0].url;
  //       onFileUpload(index || 0, uploadedFileUrl); // Use the passed index
  //       toast({
  //         title: "✅ GIF uploaded successfully!",
  //       });
  //       setUploadProgress(0);
  //     }
  //   },
  //   onUploadProgress: (progress) => {
  //     setUploadProgress(progress * 100);
  //   },
  // });

  const { startUpload: startPDFUpload } = useUploadThing("pdfUploader", {
    onClientUploadComplete: (data) => {
      if (data && data.length > 0) {
        const uploadedFileUrl = data[0].url;
        onFileUpload(index || 0, uploadedFileUrl); // Use the passed index
        toast({
          title: "✅ PDF uploaded successfully!",
        });
        setUploadProgress(0);
      }
    },
    onUploadProgress: (progress) => {
      setUploadProgress(progress * 100);
    },
  });
  const handleFileUpload = async (files: File[]) => {
    try {
      console.log("🚀 ~ handleFileUpload ~ files:", files);
      for (const file of files) {
        const fileType = file.type;

        if (fileType.startsWith("image/")) {
          await startImageUpload([file]);
        } else if (fileType === "application/pdf") {
          await startPDFUpload([file]);
        } else if (fileType === "video/mp4") {
          await startVideoUpload([file]);
        } else {
          toast({
            title: "🚨 Unsupported file type",
            description: `The file type ${fileType} is not supported.`,
            variant: "destructive",
          });
          setUploadProgress(0);
          return;
        }
      }
    } catch (error) {
      toast({
        title: "🚨 Upload failed",
        description: "Please try again later.",
        variant: "destructive",
      });
      setUploadProgress(0);
    }
  };

  return (
    <div className="mx-auto min-h-96 w-full max-w-4xl rounded-lg border border-dashed border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black">
      <FileUpload
        onChange={handleFileUpload}
        alreadyUploadedImg={alreadyUploadedImg}
        alreadyUploadedGif={alreadyUploadedGif}
        alreadyUploadedPDF={alreadyUploadedPDF}
      />
      {uploadProgress > 0 && (
        <Progress value={uploadProgress} className="mt-4" />
      )}
    </div>
  );
}

// for gif upload setup
// const handleFileUpload = async (files: File[]) => {
//   try {
//     console.log("🚀 ~ handleFileUpload ~ files:", files);
//     for (const file of files) {
//       const fileType = file.type;

//       if (fileType.startsWith("image/")) {
//         if (fileType === "image/gif") {
//           await startGifUpload([file]);
//         } else {
//           await startImageUpload([file]);
//         }
//       } else if (fileType === "application/pdf") {
//         await startPDFUpload([file]);
//       } else {
//         toast({
//           title: "🚨 Unsupported file type",
//           description: `The file type ${fileType} is not supported.`,
//           variant: "destructive",
//         });
//         setUploadProgress(0);
//         return;
//       }
//     }
//   } catch (error) {
//     toast({
//       title: "🚨 Upload failed",
//       description: "Please try again later.",
//       variant: "destructive",
//     });
//     setUploadProgress(0);
//   }
// };
