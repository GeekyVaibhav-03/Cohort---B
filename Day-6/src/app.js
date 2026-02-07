const express = require("express");
const notesModel = require("./models/notes.model");

const app = express();

app.use(express.json());
/*
-POST Method
*/

app.post("/notes" ,async (req,res) => {
    const {title , description} = req.body;

    const note = await notesModel.create({
        title,description
    })

    res.status(201).json({
        message: "Notes Created Successfully",
        note,
    })
})

//GET Method to fetch data 

app.get("/notes",async (req,res) => {
    const notes = await notesModel.find();

    res.status(200).json({
        message: "Reading notes Successfully",
        notes
    })
})


module.exports = app;