import { UploadApiOptions, v2 as cloudinary } from "cloudinary";
import { config as env } from "dotenv";

env();

export const cloudinaryConfig = cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET,
});

export const cloudinaryUploadFile = async (
  file: string,
  options?: UploadApiOptions
) => {
  return await cloudinary.uploader.upload(file, {
    folder: "cloudinary_mart",
    ...options,
  });
};

export const cloudinaryDeleteFile = async (public_id: string) => {
  return await cloudinary.uploader.destroy(public_id);
};
