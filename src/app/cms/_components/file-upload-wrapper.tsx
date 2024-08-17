"use client";
import { useState } from "react";
import { FileUpload } from "@/components/ui/file-upload";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/components/ui/use-toast";
import { useUploadThing } from "@/lib/uploadthing";

type FileUploadWrapperProps = {
  onFileUpload: (fileUrl: string) => void; // Callback to handle the uploaded file URL
  alreadyUploadedImg: string;
};

export default function FileUploadWrapper({
  onFileUpload,
  alreadyUploadedImg,
}: FileUploadWrapperProps) {
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const { toast } = useToast();

  const { startUpload } = useUploadThing("imageUploader", {
    onClientUploadComplete: (data) => {
      if (data && data.length > 0) {
        const uploadedFileUrl = data[0].url;
        onFileUpload(uploadedFileUrl);
        toast({
          title: "✅ Image uploaded successfully!",
        });
        setUploadProgress(0); // Reset progress after successful upload
      }
    },
    onUploadProgress: (progress) => {
      setUploadProgress(progress * 100);
    },
  });

  const handleFileUpload = async (files: File[]) => {
    try {
      await startUpload(files);
    } catch (error) {
      toast({
        title: "🚨 Img upload failed",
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
      />
      {uploadProgress > 0 && (
        <Progress value={uploadProgress} className="mt-4" />
      )}
    </div>
  );
}
