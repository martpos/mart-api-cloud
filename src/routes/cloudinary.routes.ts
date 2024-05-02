import { cloudinaryDelete, cloudinaryUpload } from "@/controllers";
import { Router } from "express";

const cloudinaryRoutes = Router();
const routes = cloudinaryRoutes;

routes.post("/upload", cloudinaryUpload);
routes.delete("/delete", cloudinaryDelete);

export { cloudinaryRoutes };
