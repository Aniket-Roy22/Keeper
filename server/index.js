import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/api/notes", async (req, res) => {
    try
    {
        const notes = await prisma.notes.findMany();
        res.json(notes);
    }
    catch (error)
    {
        res.json({ error: "Failed to fetch notes" });
    }
});

app.post("/api/notes/add", async (req, res) => {
    const { title, content } = req.body;

    if (!title?.trim())
    {
        return res.json({ error: "Title cannot be empty" });
    }

    try
    {
        const newNote = await prisma.notes.create({
            data: { title, content },
        });
        res.json(newNote);
    }
    catch (err)
    {
        res.json({ error: "Failed to create note" });
    }
});

app.delete("/api/notes/delete/:id", async (req, res) => {
    const id = parseInt(req.params.id);

    try
    {
        await prisma.notes.delete({
            where: {
                id: id,
            }
        });
        res.sendStatus(204);
    }
    catch (err)
    {
        res.json({ error: "Failed to delete note" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}...`);
});