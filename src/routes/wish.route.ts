import { Router } from "express";
import { wishControllers } from "../controllers/wish.controller";

export const wishRoutes = Router();

wishRoutes.get("/", wishControllers.getWishes);
wishRoutes.get("/recent", wishControllers.getRecentWishes);
wishRoutes.post("/", wishControllers.postWish);
