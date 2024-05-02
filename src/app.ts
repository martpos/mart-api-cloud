import express from "express";
import cors from "cors";
import fileupload, { Options } from "express-fileupload";
import { cloudinaryRoutes } from "@/routes";

const app = express();

const fileuploadConfig: Options = {
  useTempFiles: true,
  tempFileDir: "./cloudinary",
};

app.use(cors());
app.use(express.json());
app.use(fileupload(fileuploadConfig));
app.use("/api/cloudinary", cloudinaryRoutes);

export default app;
