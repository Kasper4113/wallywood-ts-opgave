import { Request, Response } from "express";
import { prisma } from "../prisma.js";

class PosterController {
    getRecords = async (_req: Request, res: Response) => {
        try {
            const data = await prisma.poster.findMany();
            return res.json(data);
        } catch (error) {
            console.error(`Kunne ikke hente plakater: ${error}`);
            return res.status(500).json({ message: "Kunne ikke hente plakater" });
        }
    };

    getRecord = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        if (!id) return res.status(400).json({ message: "Ugyldigt plakat-id" });

        try {
            const data = await prisma.poster.findUnique({ where: { id } });
            return data
                ? res.json(data)
                : res.status(404).json({ message: "Plakaten blev ikke fundet" });
        } catch (error) {
            console.error(`Kunne ikke hente plakat: ${error}`);
            return res.status(500).json({ message: "Kunne ikke hente plakat" });
        }
    };

    createRecord = async (req: Request, res: Response) => {
        const { name, slug, description, image, width, height, price, stock } = req.body;

        try {
            const data = await prisma.poster.create({
                data: { name, slug, description, image, width, height, price, stock }
            });
            return res.status(201).json(data);
        } catch (error) {
            console.error(`Kunne ikke oprette plakat: ${error}`);
            return res.status(500).json({ message: "Kunne ikke oprette plakat" });
        }
    };

    updateRecord = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const { name, slug, description, image, width, height, price, stock } = req.body;
        if (!id) return res.status(400).json({ message: "Ugyldigt plakat-id" });

        try {
            const data = await prisma.poster.update({
                where: { id },
                data: { name, slug, description, image, width, height, price, stock }
            });
            return res.json(data);
        } catch (error) {
            console.error(`Kunne ikke opdatere plakat: ${error}`);
            return res.status(500).json({ message: "Kunne ikke opdatere plakat" });
        }
    };

    deleteRecord = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        if (!id) return res.status(400).json({ message: "Ugyldigt plakat-id" });

        try {
            await prisma.poster.delete({ where: { id } });
            return res.json({ message: `Plakat ${id} blev slettet` });
        } catch (error) {
            console.error(`Kunne ikke slette denne plakat: ${error}`);
            return res.status(500).json({ message: "Kunne ikke slette denne plakat" });
        }
    };
}

export const posterController = new PosterController();
