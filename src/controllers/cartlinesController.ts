import { Request, Response } from "express";
import { prisma } from "../prisma.js";

class CartlinesController {
    getRecords = async (_req: Request, res: Response) => {
        try {
            const data = await prisma.cartline.findMany();
            return res.json(data);
        } catch (error) {
            console.error(`Kunne ikke hente kurvlinjer: ${error}`);
            return res.status(500).json({ message: "Kunne ikke hente kurvlinjer" });
        }
    };

    getRecord = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        if (!id) return res.status(400).json({ message: "Ugyldigt kurvlinje-id" });

        try {
            const data = await prisma.cartline.findUnique({ where: { id } });
            return data
                ? res.json(data)
                : res.status(404).json({ message: "Kurvlinjen blev ikke fundet" });
        } catch (error) {
            console.error(`Kunne ikke hente kurvlinje: ${error}`);
            return res.status(500).json({ message: "Kunne ikke hente kurvlinje" });
        }
    };

    createRecord = async (req: Request, res: Response) => {
        const { userId, posterId, quantity, postedAt } = req.body;

        try {
            const data = await prisma.cartline.create({
                data: { userId, posterId, quantity, postedAt }
            });
            return res.status(201).json(data);
        } catch (error) {
            console.error(`Kunne ikke oprette kurvlinje: ${error}`);
            return res.status(500).json({ message: "Kunne ikke oprette kurvlinje" });
        }
    };

    updateRecord = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const { userId, posterId, quantity, postedAt } = req.body;
        if (!id) return res.status(400).json({ message: "Ugyldigt kurvlinje-id" });

        try {
            const data = await prisma.cartline.update({
                where: { id },
                data: { userId, posterId, quantity, postedAt }
            });
            return res.json(data);
        } catch (error) {
            console.error(`Kunne ikke opdatere kurvlinje: ${error}`);
            return res.status(500).json({ message: "Kunne ikke opdatere kurvlinje" });
        }
    };

    deleteRecord = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        if (!id) return res.status(400).json({ message: "Ugyldigt kurvlinje-id" });

        try {
            await prisma.cartline.delete({ where: { id } });
            return res.json({ message: `Kurvlinje ${id} blev slettet` });
        } catch (error) {
            console.error(`Kunne ikke slette denne kurvlinje: ${error}`);
            return res.status(500).json({ message: "Kunne ikke slette denne kurvlinje" });
        }
    };
}

export const cartlinesController = new CartlinesController();
