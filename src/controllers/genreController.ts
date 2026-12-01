import { Request, Response } from "express";
import { prisma } from "../prisma.js";

class GenreController {
    getRecords = async (_req: Request, res: Response) => {
        try {
            const data = await prisma.genre.findMany();
            return res.json(data);
        } catch (error) {
            console.error(`Kunne ikke hente genrer: ${error}`);
            return res.status(500).json({ message: "Kunne ikke hente genrer" });
        }
    };

    getRecord = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        if (!id) return res.status(400).json({ message: "Ugyldigt genre-id" });

        try {
            const data = await prisma.genre.findUnique({ where: { id } });
            return data
                ? res.json(data)
                : res.status(404).json({ message: "Genren blev ikke fundet" });
        } catch (error) {
            console.error(`Kunne ikke hente genre: ${error}`);
            return res.status(500).json({ message: "Kunne ikke hente genre" });
        }
    };

    createRecord = async (req: Request, res: Response) => {
        const { title, slug } = req.body;

        try {
            const data = await prisma.genre.create({ data: { title, slug } });
            return res.status(201).json(data);
        } catch (error) {
            console.error(`Kunne ikke oprette genre: ${error}`);
            return res.status(500).json({ message: "Kunne ikke oprette genre" });
        }
    };

    updateRecord = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const { title, slug } = req.body;
        if (!id) return res.status(400).json({ message: "Ugyldigt genre-id" });

        try {
            const data = await prisma.genre.update({
                where: { id },
                data: { title, slug }
            });
            return res.json(data);
        } catch (error) {
            console.error(`Kunne ikke opdatere genre: ${error}`);
            return res.status(500).json({ message: "Kunne ikke opdatere genre" });
        }
    };

    deleteRecord = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        if (!id) return res.status(400).json({ message: "Ugyldigt genre-id" });

        try {
            await prisma.genre.delete({ where: { id } });
            return res.json({ message: `Genre ${id} blev slettet` });
        } catch (error) {
            console.error(`Kunne ikke slette denne genre: ${error}`);
            return res.status(500).json({ message: "Kunne ikke slette denne genre" });
        }
    };
}

export const genreController = new GenreController();
