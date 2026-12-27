import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'RCCSM College of Managements — ERP API',
      version: '1.0.0',
      description:
        'Centralized REST API for RCCSM College of Managements, Nayagarh, Odisha — Public CMS, Super Admin, Dynamic Department Admin, Student Portal, and Faculty Portal.',
    },
    servers: [{ url: '/api/v1' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./src/modules/**/*.routes.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
