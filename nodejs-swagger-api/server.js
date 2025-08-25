import express from "express"
import swaggerUI from "swagger-ui-express"
import { swaggerSpec } from "./utils/swagger.js";
const app = express();
const PORT = 3000;

app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec))

app.listen(PORT, () => {
    console.log(`Server Listening on: http://localhost:${PORT}`);
})