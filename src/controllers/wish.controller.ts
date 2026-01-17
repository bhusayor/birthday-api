import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const wishControllers = {
    getWishes: async (req: Request, res: Response) => {
        try {
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 10;
            const wishes = await prisma.birthdayWish.findMany({
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { createdAt: "desc" },
                select: {
                    id: true,
                    name: true,
                    message: true,
                },
            });
            const total = await prisma.birthdayWish.count();
            const hasMore = page * limit < total;

            return res.status(200).json({
                success: true,
                data: wishes,
                pagination: {
                    total,
                    page,
                    limit,
                    hasMore,
                },
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                success: false,
                message: "Internal server error",
            });
        }
    },

    getRecentWishes: async (req: Request, res: Response) => {
        try {
            const wishes = await prisma.birthdayWish.findMany({
                take: 5,
                orderBy: { createdAt: "desc" },
                select: {
                    id: true,
                    name: true,
                    message: true,
                },
            });
            return res.status(200).json({
                success: true,
                data: wishes,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Internal server error",
            });
        }
    },

    postWish: async (req: Request, res: Response) => {
        try {
            const { name, message } = req.body;
            if (!name || !message) {
                return res.status(400).json({
                    success: false,
                    message: "All fields are required",
                });
            }
            const wish = await prisma.birthdayWish.create({
                data: {
                    name,
                    message,
                },
            });
            return res.status(201).json({
                success: true,
                message: "Birthday wish created successfully",
                data: wish,
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                success: false,
                message: "Internal server error",
            });
        }
    },
};
