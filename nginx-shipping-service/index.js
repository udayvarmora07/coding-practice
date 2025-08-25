import express from "express"
const app = express()
const PORT = 3001;

app.get("/products", (req, res) => {
    res.send("This is shipping service products page.")
})

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:3001`);
})