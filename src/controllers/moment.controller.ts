import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { streamUpload } from "../lib/cloudinary";

export const momentController = {
    getMoments: async (req: Request, res: Response) => {
        try {
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 10;
            const moment = await prisma.moment.findMany({
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { createdAt: "desc" },
                select: {
                    id: true,
                    imageUrl: true,
                },
            });
            const total = await prisma.moment.count();
            const hasMore = page * limit < total;

            return res.status(200).json({
                success: true,
                data: moment,
                pagination: {
                    total,
                    page,
                    limit,
                    hasMore,
                },
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: "internal server error",
                error: error.message,
            });
        }
    },
    getRecentMoments: async (req: Request, res: Response) => {
        try {
            const moment = await prisma.moment.findMany({
                take: 6,
                orderBy: { createdAt: "desc" },
                select: {
                    id: true,
                    imageUrl: true,
                },
            });

            return res.status(200).json({
                success: true,
                data: moment,
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: "internal server error",
                error: error.message,
            });
        }
    },
    postMoment: async (req: Request, res: Response) => {
        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "Image is required",
                });
            }
            const uploadMoment: any = await streamUpload(req.file!.buffer);
            const moment = await prisma.moment.create({
                data: {
                    imageUrl: uploadMoment.secure_url,
                },
            });
            return res.status(201).json({
                success: true,
                message: "Moment uploaded successfully",
                data: moment,
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                success: false,
                message: "internal server error",
            });
        }
    },
};
