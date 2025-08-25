import express from "express"
export const router = express.Router()

/**
 * @swagger
 * /users:
 *   get:
 *      description: Welcome to nodejs-swagger-api
 *      responses:
 *          200:
 *              description: List of users fetched successfully!
 */
router.get("/users", (req, res) => {
    res.json({ message: "Users fetched successfully!", data: [ { id: 101, name: "Abc" }, { id: 102, name: "Def" } ] })
})