import express from "express";
const app = express();
const PORT: number = 3000;

app.get("/", (req, res) => {
    res.send("HIiiiiiiiiiiiiiiiiiiiii")
})

app.listen(PORT, () => console.log(`Server Listening on: http://localhost:${PORT}`))