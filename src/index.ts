import express from "express";
import { authRouter } from "./routes/authRouter.js";
import { cartlinesRouter } from "./routes/cartlinesRouter.js";
import { genreRouter } from "./routes/genreController.js";
import { genrePosterRelRouter } from "./routes/genrePosterRelRouter.js";
import { posterRouter } from "./routes/posterController.js";
import { userRouter } from "./routes/userRouter.js";

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRouter);
app.use("/users", userRouter);
app.use("/posters", posterRouter);
app.use("/genres", genreRouter);
app.use("/genre-poster-relations", genrePosterRelRouter);
app.use("/cartlines", cartlinesRouter);

app.use((_req, res) => {
    return res.status(404).json({ message: "Endpoint not found" });
});

app.listen(port, () => {
    console.log(`Express server is running on http://localhost:${port}`);
});
