"use client";
import { useState } from "react";
import { FileUpload } from "@/components/ui/file-upload";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/components/ui/use-toast";
import { useUploadThing } from "@/lib/uploadthing";

type FileUploadWrapperProps = {
  onFileUpload: (fileUrl: string) => void; // Callback to handle the uploaded file URL
  alreadyUploadedImg?: string;
  alreadyUploadedGif?: string;
  // alreadyUploadedVideo?: string;
};

export default function FileUploadWrapper({
  onFileUpload,
  alreadyUploadedImg,
  alreadyUploadedGif,
}: // alreadyUploadedVideo,
FileUploadWrapperProps) {
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const { toast } = useToast();

  // Image uploader setup
  const { startUpload: startImageUpload } = useUploadThing("imageUploader", {
    onClientUploadComplete: (data) => {
      if (data && data.length > 0) {
        const uploadedFileUrl = data[0].url;
        onFileUpload(uploadedFileUrl);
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

  // GIF uploader setup
  const { startUpload: startGifUpload } = useUploadThing("gifUploader", {
    onClientUploadComplete: (data) => {
      if (data && data.length > 0) {
        const uploadedFileUrl = data[0].url;
        onFileUpload(uploadedFileUrl);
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

  const handleFileUpload = async (files: File[]) => {
    try {
      console.log("1 🚀 ~ handleFileUpload ~ files:", files);

      for (const file of files) {
        const fileType = file.type;

        if (fileType.startsWith("image/")) {
          if (fileType === "image/gif") {
            await startGifUpload([file]);
          } else {
            await startImageUpload([file]);
          }
        } else {
          toast({
            title: "🚨 Unsupported file type",
            description: `The file type ${fileType} is not supported.`,
            variant: "destructive",
          });
          setUploadProgress(0); // Reset progress on unsupported file type
          return;
        }
      }
    } catch (error) {
      toast({
        title: "🚨 Upload failed",
        description: "Please try again later.",
        variant: "destructive",
      });
      setUploadProgress(0); // Reset progress on failure
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto min-h-96 border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
      <FileUpload
        onChange={handleFileUpload}
        alreadyUploadedImg={alreadyUploadedImg}
        alreadyUploadedGif={alreadyUploadedGif}
        // alreadyUploadedVideo={alreadyUploadedVideo}
      />
      {uploadProgress > 0 && (
        <Progress value={uploadProgress} className="mt-4" />
      )}
    </div>
  );
}
