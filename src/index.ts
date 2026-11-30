
import { prisma } from "./prisma.js";
import express, { Request, Response } from 'express';

import dotenv from 'dotenv';
dotenv.config();

const app = express();

const port = process.env.PORT || '4000';

app.get("/users", async (req: Request, res: Response) => {
  const users = await prisma.user.findMany();

  res.json(users);
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/brand/:id', (req: Request, res: Response) => { 
  console.log(req.params)
  const {id} = req.params
  res.send(id)
})

app.use ((req: Request, res: Response) => {
  res.send('404 - site not found');
})

app.listen(port, () => {
    console.log(`Express server is running on http://localhost:${port}`);
});




 
