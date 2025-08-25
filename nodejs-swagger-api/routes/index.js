import express from "express";
export default router = express.Router();

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get a list of users
 *     description: Retrieve a list of users from the database.
 *     responses:
 *       200:
 *         description: Successful response with a list of users.
 */
router.get("/users", (req, res) => {
  // Your logic to fetch and return users
  res.json({ users: [{ id: 101, name: "Abc Patel" }] });
});
