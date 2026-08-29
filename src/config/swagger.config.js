import swaggerJSDoc from "swagger-jsdoc";

const swaggerOptions = {
  definition: {
    openapi: "3.0.1",
    info: {
      title: "Documentación API - Backend III",
      description: "Documentación de la API del proyecto final de Backend III",
      version: "1.0.0",
    },
  },
  apis: ["./src/routes/*.js"],
};

export const swaggerSpecs = swaggerJSDoc(swaggerOptions);
