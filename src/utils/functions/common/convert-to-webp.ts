import imageCompression from "browser-image-compression";

export const convertToWebP = async (file: File): Promise<File> => {
  // List of image MIME types we want to convert
  const convertibleTypes = [
    "image/jpeg",
    "image/png",
    "image/bmp",
    "image/tiff",
    "image/jpg",
  ];

  if (convertibleTypes.includes(file.type)) {
    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
    };

    try {
      const compressedFile = await imageCompression(file, options);
      const webpBlob = await imageCompression.getFilefromDataUrl(
        await imageCompression.getDataUrlFromFile(compressedFile),
        file.name.replace(/\.[^/.]+$/, ".webp"),
        new Date().getTime()
      );
      return new File([webpBlob], file.name.replace(/\.[^/.]+$/, ".webp"), {
        type: "image/webp",
      });
    } catch (error) {
      console.error("Error converting to WebP:", error);
      return file;
    }
  }
  return file;
};
