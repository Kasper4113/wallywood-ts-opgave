import { Request, Response } from "express";
import { prisma } from "../prisma.js";

class GenrePosterRelController {
    getRecords = async (_req: Request, res: Response) => {
        try {
            const data = await prisma.genrePosterRel.findMany();
            return res.json(data);
        } catch (error) {
            console.error(`Kunne ikke hente genre/plakat-forbindelser: ${error}`);
            return res.status(500).json({ message: "Kunne ikke hente genre/plakat-forbindelser" });
        }
    };

    getRecord = async (req: Request, res: Response) => {
        const genreId = Number(req.params.genreId);
        const posterId = Number(req.params.posterId);
        if (!genreId || !posterId) {
            return res.status(400).json({ message: "Ugyldigt genre- eller plakat-id" });
        }

        try {
            const data = await prisma.genrePosterRel.findUnique({
                where: { genreId_posterId: { genreId, posterId } }
            });
            return data
                ? res.json(data)
                : res.status(404).json({ message: "Genre/plakat-forbindelsen blev ikke fundet" });
        } catch (error) {
            console.error(`Kunne ikke hente genre/plakat-forbindelse: ${error}`);
            return res.status(500).json({ message: "Kunne ikke hente genre/plakat-forbindelse" });
        }
    };

    createRecord = async (req: Request, res: Response) => {
        const { genreId, posterId } = req.body;

        try {
            const data = await prisma.genrePosterRel.create({
                data: { genreId, posterId }
            });
            return res.status(201).json(data);
        } catch (error) {
            console.error(`Kunne ikke oprette genre/plakat-forbindelse: ${error}`);
            return res.status(500).json({ message: "Kunne ikke oprette genre/plakat-forbindelse" });
        }
    };

    updateRecord = async (req: Request, res: Response) => {
        const genreId = Number(req.params.genreId);
        const posterId = Number(req.params.posterId);
        const { genreId: newGenreId, posterId: newPosterId } = req.body;
        if (!genreId || !posterId) {
            return res.status(400).json({ message: "Ugyldigt genre- eller plakat-id" });
        }

        try {
            const data = await prisma.genrePosterRel.update({
                where: { genreId_posterId: { genreId, posterId } },
                data: {
                    genreId: newGenreId,
                    posterId: newPosterId
                }
            });
            return res.json(data);
        } catch (error) {
            console.error(`Kunne ikke opdatere genre/plakat-forbindelse: ${error}`);
            return res.status(500).json({ message: "Kunne ikke opdatere genre/plakat-forbindelse" });
        }
    };

    deleteRecord = async (req: Request, res: Response) => {
        const genreId = Number(req.params.genreId);
        const posterId = Number(req.params.posterId);
        if (!genreId || !posterId) {
            return res.status(400).json({ message: "Ugyldigt genre- eller plakat-id" });
        }

        try {
            await prisma.genrePosterRel.delete({
                where: { genreId_posterId: { genreId, posterId } }
            });
            return res.json({ message: "Genre/plakat-forbindelsen blev slettet" });
        } catch (error) {
            console.error(`Kunne ikke slette genre/plakat-forbindelse: ${error}`);
            return res.status(500).json({ message: "Kunne ikke slette genre/plakat-forbindelse" });
        }
    };
}

export const genrePosterRelController = new GenrePosterRelController();
