import multer from "multer";
import { Router } from "express";
import { momentController } from "../controllers/moment.controller";

export const momentRoutes = Router();
const upload = multer({ storage: multer.memoryStorage() });

momentRoutes.get("/", momentController.getMoments);
momentRoutes.get("/recent", momentController.getRecentMoments);
momentRoutes.post("/", upload.single("imageUrl"), momentController.postMoment);
