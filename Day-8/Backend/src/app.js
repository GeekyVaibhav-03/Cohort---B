const express = require("express");
const notesModel = require("./Model/notes.model");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors())

app.post("/api/notes" , async (req,res) => {
    const {title , description} = req.body;
    const notes = await notesModel.create({
        title,description
    })

    res.status(201).json({
        message : 'Notes prapt hue',
        notes
    })
})

app.get("/api/notes", async (req,res) => {
    const notes = await notesModel.find();

    res.status(200).json({
        message : "Notes fetch hue",
        notes
    })
})

app.delete("/api/notes/:id", async (req,res) => {
    const id = req.params.id;
    console.log(id)

    await notesModel.findByIdAndDelete(id);

    res.status(200).json({
        message : "Notes deleted successfully"
    })
})

app.patch("/api/notes/:id" , async (req,res) => {
    const id = req.params.id;
    const {description} = req.body;

    await notesModel.findByIdAndUpdate(id , {description});

    res.status(200).json({
        message : "Notes Updated successfully",
    })
})

module.exports = app;