import { cloudinaryDeleteFile } from "@/libs";
import { Request, Response } from "express";

export const cloudinaryDelete = async (req: Request, res: Response) => {
  try {
    const { params } = req;
    const cloudinaryDelete = await cloudinaryDeleteFile(params.public_id);

    return res.json({
      code: 200,
      message: "Cloudinary delete successfully",
      cloudinaryDelete,
    });
  } catch (error: any) {
    return res.status(500).json({
      code: 200,
      message: error.message,
      cloudinaryDelete: null,
    });
  }
};
