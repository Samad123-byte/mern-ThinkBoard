import express from "express"
import { addNotes, deleteNotes, getAllNotes, getNoteById, updateNotes } from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes)

router.get("/:id", getNoteById)

router.post("/", addNotes)

router.put("/:id", updateNotes)

router.delete("/:id", deleteNotes)

export default router;