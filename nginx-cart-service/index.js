import express from "express"
const app = express()
const PORT = 3002;

app.get("/", (req, res) => {
    res.send("This is cart service home page.")
})

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:3002`);
})