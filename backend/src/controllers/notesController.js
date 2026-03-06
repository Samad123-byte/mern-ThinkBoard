import Note from "../models/Note.js"

export async function getAllNotes  (req,res) {
try {

const notes = await Note.find().sort({createdAt: -1})// newest first
res.status(200).json(notes)
    
} catch (error) {
console.error("error in the get method", error)

res.status(500).json({message: "internal server error"})
}
}

export async function getNoteById (req,res) {
try {
const note = await Note.findById(req.params.id)
if(!note) return res.status(404).json({message: "note not found"})
res.json(note)
} catch (error) {
console.error("error in the getby id method", error)

res.status(500).json({message: "internal server error"})
}
}

export async function addNotes  (req,res) {
try {

const {title, content} = req.body;
const note = new Note({title, content});

const addNote = await note.save();
res.status(201).json(addNote)

} catch (error) {
 console.error("error in the Add method", error)

res.status(500).json({message: "internal server error"})   
}
}

export async function updateNotes  (req,res) {

try {
const {title, content} = req.body;
const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {
    new: true
})

if(!updatedNote) return res.status(404).json({message: "note not found"})


res.status(200).json(updatedNote)
} catch (error) {
console.error("error in the update method", error)

res.status(500).json({message: "internal server error"})   
}

}

export async function deleteNotes (req,res) {

try {

const deletedNote = await Note.findByIdAndDelete(req.params.id);

if(!deletedNote) return res.status(404).json({message: "note not found"})

res.status(200).json({message: "Note is deleted"})

} catch (error) {
console.error("error in the delete method", error)

res.status(500).json({message: "internal server error"})   
}

}