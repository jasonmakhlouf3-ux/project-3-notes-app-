import { Router } from "express";
import { AppDataSource } from "../data-source";
import { Note } from "../entity/Note";

const router = Router();

router.get("/", async (_req, res) => {
  const noteRepository = AppDataSource.getRepository(Note);

  const notes = await noteRepository.find({
    order: { updatedAt: "DESC" },
  });

  res.json(notes);
});

router.get("/:id", async (req, res) => {
  const noteRepository = AppDataSource.getRepository(Note);

  const note = await noteRepository.findOneBy({
    id: Number(req.params.id),
  });

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.json(note);
});

router.post("/", async (req, res) => {
  const { title, content, pinned } = req.body;
  const noteRepository = AppDataSource.getRepository(Note);

  const newNote = noteRepository.create({
    title,
    content,
    pinned: pinned ?? false,
  });

  const savedNote = await noteRepository.save(newNote);
  res.status(201).json(savedNote);
});

router.put("/:id", async (req, res) => {
  const noteRepository = AppDataSource.getRepository(Note);

  const note = await noteRepository.findOneBy({
    id: Number(req.params.id),
  });

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  const { title, content, pinned } = req.body;

  note.title = title ?? note.title;
  note.content = content ?? note.content;
  note.pinned = pinned ?? note.pinned;

  const updatedNote = await noteRepository.save(note);
  res.json(updatedNote);
});

router.delete("/:id", async (req, res) => {
  const noteRepository = AppDataSource.getRepository(Note);

  const note = await noteRepository.findOneBy({
    id: Number(req.params.id),
  });

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  await noteRepository.remove(note);
  res.json({ message: "Note deleted successfully" });
});

export default router;
