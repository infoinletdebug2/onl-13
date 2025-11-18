import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { prettyJSON } from 'hono/pretty-json';
import { apiReference } from '@scalar/hono-api-reference';
import routes from './routes/index';
import { dbMiddleware } from './middleware/db-middleware';
import { errorHandler } from './middleware/error-handler';

// Define environment bindings for TypeScript
type Bindings = {
  FLUXEZ_API_KEY: string;
  FLUXEZ_ANON_KEY: string;
};

const app = new Hono<{ Bindings: Bindings }>();

// Global middleware
app.use('*', logger());
app.use('*', prettyJSON());
app.use('*', cors({
  origin: '*',
  credentials: true,
  allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization', 'x-api-key'],
}));

// Error handling middleware
app.onError(errorHandler);

// Database middleware - injects FluxezClient into context
app.use('*', dbMiddleware);

// Health check (root level)
app.get('/health', (c) => {
  const baseUrl = new URL(c.req.url).origin;

  // Log server info on health check (useful for wrangler dev)
  console.log('\n🚀 onl 13 API');
  console.log('📚 Docs: ' + baseUrl + '/docs');
  console.log('🔧 API: ' + baseUrl + '/api/v1\n');

  return c.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'onl 13',
    documentation: baseUrl + '/docs',
    apiBase: baseUrl + '/api/v1',
  });
});

// Mount all API routes under /api/v1
app.route('/api/v1', routes);

// API Documentation - Swagger-like UI at /docs
app.get('/docs', apiReference({
  theme: 'purple',
  spec: {
    url: '/openapi.json',
  },
  authentication: {
    preferredSecurityScheme: 'bearerAuth',
    apiKey: {
      token: '',
    },
  },
  defaultHttpClient: {
    targetKey: 'js',
    clientKey: 'fetch',
  },
}));

// OpenAPI spec endpoint
app.get('/openapi.json', (c) => {
  const spec = {
  "openapi": "3.0.0",
  "info": {
    "title": "onl 13",
    "version": "1.0.0",
    "description": "Generated Hono.js API for onl 13"
  },
  "servers": [
    {
      "url": "http://localhost:4000",
      "description": "Local development server"
    }
  ],
  "components": {
    "securitySchemes": {
      "apiKey": {
        "type": "apiKey",
        "in": "header",
        "name": "x-api-key",
        "description": "API key from Fluxez (anon_ or service_ prefix)"
      },
      "bearerAuth": {
        "type": "http",
        "scheme": "bearer",
        "bearerFormat": "JWT",
        "description": "JWT token from authentication"
      }
    }
  },
  "paths": {
    "/api/v1/auth/register": {
      "post": {
        "summary": "Register a new user",
        "tags": [
          "Authentication"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "email",
                  "password"
                ],
                "properties": {
                  "email": {
                    "type": "string",
                    "format": "email",
                    "example": "user@example.com"
                  },
                  "password": {
                    "type": "string",
                    "minLength": 6,
                    "example": "password123"
                  },
                  "name": {
                    "type": "string",
                    "example": "John Doe"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "User registered successfully"
          },
          "400": {
            "description": "Bad request - invalid input"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/auth/login": {
      "post": {
        "summary": "Login with email and password",
        "tags": [
          "Authentication"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "email",
                  "password"
                ],
                "properties": {
                  "email": {
                    "type": "string",
                    "format": "email",
                    "example": "user@example.com"
                  },
                  "password": {
                    "type": "string",
                    "example": "password123"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Login successful"
          },
          "401": {
            "description": "Unauthorized - invalid credentials"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/auth/me": {
      "get": {
        "summary": "Get current user profile",
        "tags": [
          "Authentication"
        ],
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "User profile retrieved successfully"
          },
          "401": {
            "description": "Unauthorized - no token provided"
          }
        }
      }
    },
    "/api/v1/crypto_holdings": {
      "get": {
        "summary": "List all crypto_holdings",
        "tags": [
          "Crypto Holdings"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 1
            }
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 10
            }
          },
          {
            "name": "search",
            "in": "query",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "List of crypto_holdings retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "post": {
        "summary": "Create a new crypto_holding",
        "tags": [
          "Crypto Holdings"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "user_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "name": {
                    "type": "string",
                    "example": "John Doe"
                  },
                  "status": {
                    "type": "string",
                    "example": "active"
                  }
                },
                "required": [
                  "user_id",
                  "name"
                ]
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "crypto_holding created successfully"
          },
          "400": {
            "description": "Bad request - invalid input"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/crypto_holdings/{id}": {
      "get": {
        "summary": "Get a single crypto_holding by ID",
        "tags": [
          "Crypto Holdings"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "crypto_holding retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "crypto_holding not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "patch": {
        "summary": "Update a crypto_holding",
        "tags": [
          "Crypto Holdings"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "user_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "name": {
                    "type": "string",
                    "example": "John Doe"
                  },
                  "status": {
                    "type": "string",
                    "example": "active"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "crypto_holding updated successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "crypto_holding not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "delete": {
        "summary": "Delete a crypto_holding",
        "tags": [
          "Crypto Holdings"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "crypto_holding deleted successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "crypto_holding not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    }
  }
};
  return c.json(spec);
});

// Root endpoint - shows welcome message with links
app.get('/', (c) => {
  const baseUrl = new URL(c.req.url).origin;
  console.log('\n🚀 onl 13 API Server');
  console.log('📚 API Documentation: ' + baseUrl + '/docs');
  console.log('🏥 Health Check: ' + baseUrl + '/health');
  console.log('🔧 API Base: ' + baseUrl + '/api/v1\n');

  return c.json({
    success: true,
    message: 'Welcome to onl 13 API',
    version: '1.0.0',
    documentation: baseUrl + '/docs',
    health: baseUrl + '/health',
    apiBase: baseUrl + '/api/v1',
    authentication: {
      howTo: [
        '1. Register: POST ' + baseUrl + '/api/v1/auth/register',
        '2. Login: POST ' + baseUrl + '/api/v1/auth/login (returns JWT token)',
        '3. Use token: Add header "Authorization: Bearer YOUR_JWT_TOKEN"',
        '4. In Swagger UI: Click "Authorize" button and paste your JWT token',
      ],
    },
  });
});

// 404 handler
app.notFound((c) => {
  return c.json({
    success: false,
    message: 'Not Found',
    path: c.req.path,
  }, 404);
});

export default app;
