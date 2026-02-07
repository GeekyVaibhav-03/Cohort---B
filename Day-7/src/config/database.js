const mongoose = require("mongoose");

function connectToDB(){
    mongoose.connect("mongodb+srv://bharadevaibhav7_db_user:0Dpe17zyU3YMmUWe@cluster0.37nliqf.mongodb.net/day-7")
    .then(() => {
        console.log("Connected to DB");
    })
}

module.exports = connectToDB;