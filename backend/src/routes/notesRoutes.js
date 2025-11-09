import express from 'express';
import { getAllNotes, createtNote, deleteNote, updateNote, getNoteById} from '../controllers/notesController.js'

const router = express.Router();

router.get('/', getAllNotes);

router.post('/', createtNote);

router.put('/:id', updateNote);

router.delete('/:id', deleteNote);

router.get('/:id', getNoteById);

export default router;