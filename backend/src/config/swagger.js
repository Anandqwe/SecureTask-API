/**
 * src/config/swagger.js
 * Swagger/OpenAPI documentation configuration.
 */

const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SecureTask API',
      version: '1.0.0',
      description:
        'A scalable REST API with JWT Authentication & Role-Based Access Control. Built for PrimeTrade technical assignment.',
      contact: {
        name: 'PrimeTrade Engineering',
      },
      license: {
        name: 'MIT',
      },
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token (without "Bearer " prefix)',
        },
      },
    },
    tags: [
      { name: 'Authentication', description: 'Register, Login, Profile' },
      { name: 'Tasks', description: 'Task CRUD operations' },
      { name: 'Users (Admin)', description: 'User management (admin only)' },
    ],
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
