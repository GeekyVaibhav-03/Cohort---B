const express = require("express");
const app = express();

app.use(express.json());

const notes = [];

app.get("/" , (req,res) => {
    res.send("Hello frm /")
})

// Post request to create some notes

app.post("/notes" , (req,res) => {
    console.log(req.body);
    notes.push(req.body);
    res.send("notes created");
})

//Get request for accessing notes or retrieving data from the server to client
app.get("/notes" , (req,res) => {
    res.send(notes);
}) 

//Delete request to delete notes from the created notes array
app.delete("/notes/:index" , (req,res)=>{
    delete notes[req.params.index];
    res.send("Notes deleted Successfully");
})

//Patch request to update a significant part of thee notes
app.patch("/notes/:index" , (req,res) => {
    notes[req.params.index].description = req.body.description;
    res.send("Updated successfully");
}) 
module.exports = app;