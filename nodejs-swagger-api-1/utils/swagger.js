import swaggerJSDoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Open API documentation",
            version: "1.0.0",
            description: "API documentation for nodejs project"
        }
    },
    apis: ['./routes/*.js']
}

const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;