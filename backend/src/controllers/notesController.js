import Note from "../models/Note.js"

export const getAllNotes = async (req, res) => {
    try {
        const note = await Note.find().sort({createdAt: -1}); //-1 will sort in desc order newest first
        res.status(200).json(note);
    } catch (error) {
        console.error("Error in getAllNotes controller", error);

        res.status(500).json({message: "Internal server error"});
    }
}

export const createtNote = async (req, res) => {

    try {
        const { title, content } = req.body;

        const newNote = new Note({
            title: title,
            content: content,
        })

        const savedNote = await newNote.save();

        res.status(201).json(savedNote);
        
    } catch (error) {
        console.error("Errpr in createNote controller", error);
        res.status(500).json({message: "Internal server error"})
    }
        
}

export const updateNote = async (req, res) => {
    try {
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id, 
            req.body,
            {new: true}
        );

        if(!deleteNote) return res.status(404).json({message: "Note not found"})

        res.status(200).json(updatedNote)
    } catch (error) {
        console.errror("Error in updateNote controller", error);
        res.status(500).json({message: "Internal server error"});
    }
}

export const deleteNote = async (req,res) => {
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if(!deleteNote) return res.status(404).json({message: "Note not found"})

        res.status(200).json(deletedNote);
    } catch (error) {
        console.error("Error in deleting Note", error);
        res.status(500).json({message: "Internal server error"});
    }
}

export const getNoteById = async (req, res) => {
    try {
        const getNote = await Note.findById(req.params.id);
        if(!getNote) return res.status(404).json({message: "Note not found"})
        res.status(200).json(getNote);
    } catch (error) {
        console.error("Error getting note by Id", error);
        res.status(500).json({message: "Internal server error"});
    }
}