const express = require("express");

const {
  createNote,
  createBulkNotes,
  getAllNotes,
  getNoteById,
  replaceNote,
  updateNote,
  deleteNote,
  deleteBulkNotes,
  getNotesByCategory,
  getNotesByStatus
} = require("../controllers/note.controller");

const router = express.Router();

router.post("/", createNote);

router.post("/bulk", createBulkNotes);

router.get("/", getAllNotes);

router.get("/:id", getNoteById);

router.put("/:id", replaceNote);

router.patch("/:id", updateNote);

router.delete("/:id", deleteNote);

router.delete("/bulk", deleteBulkNotes);

router.get("/category/:category", getNotesByCategory);

router.get("/status/:isPinned", getNotesByStatus);

module.exports = router;
