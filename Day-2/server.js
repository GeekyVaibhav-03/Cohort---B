const express = require("express");

const app = express();

app.get("/",(req , res) => {
    res.send("Hello bacho");
})
app.listen(3000);
