import { Request, Response } from "express";
import { cloudinaryUploadFile } from "@/libs";
import fs from "fs-extra";

export const cloudinaryUpload = async (req: Request, res: Response) => {
  try {
    const { files, body } = req;
    if (files?.photo) {
      const tempFilePath =
        files.photo instanceof Array
          ? files.photo[0].tempFilePath
          : files.photo.tempFilePath;
      const cloudinaryUploaded = await cloudinaryUploadFile(tempFilePath, body);
      await fs.remove(tempFilePath);
      return res.status(200).json({
        code: 200,
        message: "Cloudinary uploaded successfully",
        cloudinaryUploaded,
      });
    }
    return res.status(204);
  } catch (error: any) {
    return res.status(500).json({
      code: 500,
      message: error.message,
      cloudinaryUploaded: null,
    });
  }
};
