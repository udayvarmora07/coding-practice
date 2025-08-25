// import express from "express"
const express = require("express")
const app = express()
const PORT = 3000;

// app.get('/', (req,res) => {
//     res.send("Hello uday")
// })

app.get("/about", (req, res) => {

    res.json({
        msg: "hjfgh"
    })
    // res.send("This is auth service login page.")
})

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:3000`);
})