const express = require("express");
const app = express();

app.use(express.json());

const notes = [];

app.get("/" , (req,res) => {
    res.send("Mein hun ghatotkach mein duniya mein sabse nirala")
})

app.post("/notes", (req,res) => {
    notes.push(req.body);
    res.send("Ae notes bangayo re");
})

app.get("/notes" , (req,res) => {
    res.send(notes);
})

app.delete("/notes/:index",(req,res) => {
    delete notes[req.params.index];
    res.send("Delete Hogayo re");
})

app.patch("/notes/:index" , (req,res) => {
    notes[req.params.index].description = req.body.description;
    res.send("Update Hogya re");
})


module.exports = app;

