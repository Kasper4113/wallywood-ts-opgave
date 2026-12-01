import { Request, Response } from "express"
import bcrypt from 'bcrypt'
import { prisma } from "../prisma.js"

class UserController {

    createRecord = async (req: Request, res: Response) => {
        const { password, zipcode, isActive, ...userData } = req.body

        const hashedPassword = await bcrypt.hash(password,10)

        try {
            const data = await prisma.user.create({
                data: {
                    ...userData,
                    zipcode: Number(zipcode),
                    isActive: Boolean(isActive),
                    password: hashedPassword
                }
            })
            res.json
        } catch (error) {
            console.error(`Kunne ikke oprette bruger: ${error}`);
        }
    }

    getRecord = async (req: Request, res: Response) => {
        const { id } = req.params
        try {
            const data = await prisma.user.findUnique({
                where: { id: Number(id) },
                omit: {
                    password: true,
                    refreshToken: true
                }
            })
        } catch (error) {
            console.error(`kunne ikke få bruger data: ${error}`)
        }
    }

    getRecords = async (req: Request, res: Response) => {
        try {
            const data = await prisma.user.findMany({
                omit: {
                    password: true,
                    refreshToken: true
                }
            })
        } catch (error) {
            console.error(`kunne ikke få bruger data: ${error}`)
        }
    }

    updateRecord = async (req: Request, res: Response) => {
        const { id } = req.params
        const { password, zipcode, isActive, ...userData } = req.body
        
        if(typeof password === "string" && password.length > 0) {
            userData.password = await bcrypt.hash(password,10)
        }
        try {
            const data = await prisma.user.update({
                where: { id: Number(id) },
                data: {
                    ...userData,
                    zipcode: Number(zipcode),
                    isActive: Boolean(isActive)
                }
            })
        } catch (error) {
            console.error(`Kunne ikke opdatere bruger: ${error}`)
        }
    }

    deleteRecord = async (req: Request, res: Response) => {
        const id = Number(req.params.id);

        try {
            await prisma.user.delete({
                where: { id }
            });
            return res.status(200).json({ message: `user ${id} er slettet` });
        } catch (error) {
            console.error(`User ${id} kunne ikke slettes`)
        }
    }
}

export const userController = new UserController()