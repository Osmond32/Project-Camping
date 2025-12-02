import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import usersRoutes from "./routes/usersRoutes.js";


dotenv.config();


const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Bienvenue dans l'API de campingproject !" });
});

app.use("/api/users", usersRoutes);



app.listen(process.env.SERVER_PORT, () => {
    console.log(`L'API est lancée sur http://localhost:${process.env.SERVER_PORT}`);
});
