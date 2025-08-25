import express from "express"
import swaggerUI from "swagger-ui-express"
import swaggerSpec from "./utils/swagger.js";
const app = express()
const PORT = 3000;

app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec))

import {router as userRoutes} from "./routes/index.js" 
app.use("/", userRoutes)

app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
})