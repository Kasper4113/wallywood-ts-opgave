import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { prisma } from "../prisma.js";

class UserController {
    createRecord = async (req: Request, res: Response) => {
        const { firstname, lastname, email, password, role, zipcode, birthdate, isActive } = req.body;

        try {
            const data = await prisma.user.create({
                data: {
                    firstname,
                    lastname,
                    email,
                    password: await bcrypt.hash(password, 10),
                    role,
                    zipcode: zipcode === undefined ? undefined : Number(zipcode),
                    birthdate: birthdate === undefined ? undefined : new Date(birthdate),
                    isActive
                },
                omit: {
                    password: true,
                    refreshToken: true
                }
            });
            return res.status(201).json(data);
        } catch (error) {
            console.error(`Kunne ikke oprette bruger: ${error}`);
            return res.status(500).json({ message: "Kunne ikke oprette bruger" });
        }
    };

    getRecord = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        if (!id) return res.status(400).json({ message: "Ugyldigt bruger-id" });

        try {
            const data = await prisma.user.findUnique({
                where: { id },
                omit: {
                    password: true,
                    refreshToken: true
                }
            });

            if (!data) {
                return res.status(404).json({ message: "Brugeren blev ikke fundet" });
            }
            return res.json(data);
        } catch (error) {
            console.error(`Kunne ikke hente bruger: ${error}`);
            return res.status(500).json({ message: "Kunne ikke hente bruger" });
        }
    };

    getRecords = async (_req: Request, res: Response) => {
        try {
            const data = await prisma.user.findMany({
                omit: {
                    password: true,
                    refreshToken: true
                }
            });
            return res.json(data);
        } catch (error) {
            console.error(`Kunne ikke hente brugere: ${error}`);
            return res.status(500).json({ message: "Kunne ikke hente brugere" });
        }
    };

    updateRecord = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        if (!id) return res.status(400).json({ message: "Ugyldigt bruger-id" });
        const { firstname, lastname, email, password, role, zipcode, birthdate, isActive } = req.body;

        try {
            const data = await prisma.user.update({
                where: { id },
                data: {
                    firstname,
                    lastname,
                    email,
                    password: typeof password === "string" && password.length > 0
                        ? await bcrypt.hash(password, 10)
                        : undefined,
                    role,
                    zipcode: zipcode === undefined ? undefined : Number(zipcode),
                    birthdate: birthdate === undefined ? undefined : new Date(birthdate),
                    isActive
                },
                omit: {
                    password: true,
                    refreshToken: true
                }
            });
            return res.json(data);
        } catch (error) {
            console.error(`Kunne ikke opdatere bruger: ${error}`);
            return res.status(500).json({ message: "Kunne ikke opdatere bruger" });
        }
    };

    deleteRecord = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        if (!id) return res.status(400).json({ message: "Ugyldigt bruger-id" });

        try {
            await prisma.user.delete({ where: { id } });
            return res.json({ message: `Bruger ${id} blev slettet` });
        } catch (error) {
            console.error(`Kunne ikke slette denne bruger: ${error}`);
            return res.status(500).json({ message: "Kunne ikke slette denne bruger" });
        }
    };
}

export const userController = new UserController();
