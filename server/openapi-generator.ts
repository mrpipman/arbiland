import type { Express } from "express";
import fs from "fs";
import path from "path";

interface OpenAPIPath {
  [method: string]: {
    summary: string;
    description: string;
    tags: string[];
    parameters?: any[];
    requestBody?: any;
    responses: {
      [statusCode: string]: {
        description: string;
        content?: any;
      };
    };
    security?: any[];
  };
}

interface OpenAPISpec {
  openapi: string;
  info: {
    title: string;
    description: string;
    version: string;
    contact: {
      name: string;
      url: string;
      email: string;
    };
  };
  servers: Array<{
    url: string;
    description: string;
  }>;
  tags: Array<{
    name: string;
    description: string;
  }>;
  paths: { [path: string]: OpenAPIPath };
  components: {
    schemas: any;
    securitySchemes: any;
  };
}

export function generateOpenAPISpec(): OpenAPISpec {
  const spec: OpenAPISpec = {
    openapi: "3.0.3",
    info: {
      title: "BetFlow API",
      description: "Comprehensive sports betting arbitrage platform API with real-time SureBet detection, omnichannel notifications, and advanced analytics",
      version: "1.0.0",
      contact: {
        name: "BetFlow Support",
        url: "https://betflow.replit.app",
        email: "support@betflow.app"
      }
    },
    servers: [
      {
        url: "/api",
        description: "Production API Server"
      }
    ],
    tags: [
      { name: "Authentication", description: "User authentication and session management" },
      { name: "SureBets", description: "Arbitrage betting opportunities and calculations" },
      { name: "Bookmakers", description: "Betting platform management" },
      { name: "Markets", description: "Betting market information" },
      { name: "Notifications", description: "Multi-channel notification system" },
      { name: "Analytics", description: "Data insights and performance metrics" },
      { name: "Admin", description: "Administrative operations" },
      { name: "Support", description: "Customer support and chat system" },
      { name: "Gamification", description: "User engagement and rewards" },
      { name: "Partners", description: "Exclusive partnerships and deals" },
      { name: "Monitoring", description: "System health and metrics" }
    ],
    paths: {
      // Authentication endpoints
      "/auth/signin": {
        post: {
          summary: "User sign in",
          description: "Authenticate user with email/username and password",
          tags: ["Authentication"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["username", "password"],
                  properties: {
                    username: { type: "string", description: "Username or email" },
                    password: { type: "string", format: "password" }
                  }
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Successful authentication",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      user: { $ref: "#/components/schemas/User" },
                      token: { type: "string" }
                    }
                  }
                }
              }
            },
            "401": { description: "Invalid credentials" }
          }
        }
      },
      "/auth/signup": {
        post: {
          summary: "User registration",
          description: "Create new user account",
          tags: ["Authentication"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["username", "email", "password"],
                  properties: {
                    username: { type: "string" },
                    email: { type: "string", format: "email" },
                    password: { type: "string", format: "password" },
                    name: { type: "string" }
                  }
                }
              }
            }
          },
          responses: {
            "201": { description: "User created successfully" },
            "400": { description: "Validation error" },
            "409": { description: "User already exists" }
          }
        }
      },
      "/auth/me": {
        get: {
          summary: "Get current user",
          description: "Retrieve authenticated user information",
          tags: ["Authentication"],
          security: [{ bearerAuth: [] }],
          responses: {
            "200": {
              description: "Current user information",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/User" }
                }
              }
            },
            "401": { description: "Not authenticated" }
          }
        }
      },
      "/auth/signout": {
        post: {
          summary: "Sign out",
          description: "End user session",
          tags: ["Authentication"],
          security: [{ bearerAuth: [] }],
          responses: {
            "200": { description: "Successfully signed out" }
          }
        }
      },

      // SureBets endpoints
      "/get_surebets": {
        get: {
          summary: "Get arbitrage opportunities",
          description: "Retrieve current SureBet opportunities with profit calculations",
          tags: ["SureBets"],
          parameters: [
            {
              name: "sport",
              in: "query",
              schema: { type: "string" },
              description: "Filter by sport (football, basketball, tennis, etc.)"
            },
            {
              name: "minProfit",
              in: "query",
              schema: { type: "number", minimum: 0 },
              description: "Minimum profit percentage"
            },
            {
              name: "limit",
              in: "query",
              schema: { type: "integer", minimum: 1, maximum: 100, default: 20 },
              description: "Number of results to return"
            }
          ],
          responses: {
            "200": {
              description: "List of SureBet opportunities",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      surebets: {
                        type: "array",
                        items: { $ref: "#/components/schemas/SureBet" }
                      },
                      total: { type: "integer" }
                    }
                  }
                }
              }
            }
          }
        }
      },
      "/surebets/{id}/calculate-stakes": {
        post: {
          summary: "Calculate bet stakes",
          description: "Calculate optimal stake distribution for a SureBet",
          tags: ["SureBets"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
              description: "SureBet ID"
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["bankroll"],
                  properties: {
                    bankroll: { type: "number", minimum: 1 },
                    method: { type: "string", enum: ["equal", "dutch"], default: "dutch" }
                  }
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Calculated stakes and profit distribution",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/StakeCalculation" }
                }
              }
            }
          }
        }
      },

      // Notifications endpoints
      "/get_notifications": {
        get: {
          summary: "Get user notifications",
          description: "Retrieve notifications for authenticated user",
          tags: ["Notifications"],
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: "unread",
              in: "query",
              schema: { type: "boolean" },
              description: "Filter by read status"
            }
          ],
          responses: {
            "200": {
              description: "User notifications",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Notification" }
                  }
                }
              }
            }
          }
        }
      },
      "/notifications/settings": {
        get: {
          summary: "Get notification preferences",
          description: "Retrieve user's notification settings and preferences",
          tags: ["Notifications"],
          security: [{ bearerAuth: [] }],
          responses: {
            "200": {
              description: "User notification settings",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/NotificationSettings" }
                }
              }
            }
          }
        },
        put: {
          summary: "Update notification preferences",
          description: "Update user's notification settings and channel preferences",
          tags: ["Notifications"],
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/NotificationSettings" }
              }
            }
          },
          responses: {
            "200": { description: "Settings updated successfully" }
          }
        }
      },

      // Analytics endpoints
      "/analytics": {
        get: {
          summary: "Get analytics data",
          description: "Retrieve comprehensive analytics and performance metrics",
          tags: ["Analytics"],
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: "period",
              in: "query",
              schema: { type: "string", enum: ["7d", "30d", "90d", "1y"], default: "30d" }
            }
          ],
          responses: {
            "200": {
              description: "Analytics data",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Analytics" }
                }
              }
            }
          }
        }
      },

      // Rate limiting status
      "/rate-limit-status": {
        get: {
          summary: "Get rate limit status",
          description: "Check current rate limiting status and quotas",
          tags: ["Monitoring"],
          responses: {
            "200": {
              description: "Rate limit information",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/RateLimitStatus" }
                }
              }
            }
          }
        }
      }
    },
    components: {
      schemas: {
        User: {
          type: "object",
          properties: {
            id: { type: "integer" },
            username: { type: "string" },
            email: { type: "string", format: "email" },
            name: { type: "string" },
            role: { type: "string", enum: ["user", "admin"] },
            createdAt: { type: "string", format: "date-time" }
          }
        },
        SureBet: {
          type: "object",
          properties: {
            id: { type: "string" },
            sport: { type: "string" },
            league: { type: "string" },
            eventName: { type: "string" },
            startTime: { type: "string", format: "date-time" },
            profitMargin: { type: "number", minimum: 0 },
            legs: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  bookmaker: { type: "string" },
                  market: { type: "string" },
                  selection: { type: "string" },
                  odds: { type: "number", minimum: 1 }
                }
              }
            }
          }
        },
        StakeCalculation: {
          type: "object",
          properties: {
            totalStake: { type: "number" },
            expectedProfit: { type: "number" },
            profitMargin: { type: "number" },
            stakes: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  bookmaker: { type: "string" },
                  stake: { type: "number" },
                  return: { type: "number" }
                }
              }
            }
          }
        },
        Notification: {
          type: "object",
          properties: {
            id: { type: "string" },
            type: { type: "string" },
            title: { type: "string" },
            message: { type: "string" },
            read: { type: "boolean" },
            createdAt: { type: "string", format: "date-time" }
          }
        },
        NotificationSettings: {
          type: "object",
          properties: {
            email: { type: "boolean" },
            push: { type: "boolean" },
            sms: { type: "boolean" },
            telegram: { type: "boolean" },
            whatsapp: { type: "boolean" },
            profitThreshold: { type: "number", minimum: 0 },
            quietHours: {
              type: "object",
              properties: {
                enabled: { type: "boolean" },
                start: { type: "string", pattern: "^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$" },
                end: { type: "string", pattern: "^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$" }
              }
            }
          }
        },
        Analytics: {
          type: "object",
          properties: {
            totalProfits: { type: "number" },
            successRate: { type: "number" },
            avgProfit: { type: "number" },
            betsPlaced: { type: "integer" },
            chartData: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  date: { type: "string", format: "date" },
                  profit: { type: "number" },
                  bets: { type: "integer" }
                }
              }
            }
          }
        },
        RateLimitStatus: {
          type: "object",
          properties: {
            remaining: { type: "integer" },
            limit: { type: "integer" },
            resetTime: { type: "string", format: "date-time" },
            windowType: { type: "string", enum: ["sliding", "fixed"] }
          }
        },
        Error: {
          type: "object",
          properties: {
            error: { type: "string" },
            message: { type: "string" },
            code: { type: "integer" }
          }
        }
      },
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        },
        cookieAuth: {
          type: "apiKey",
          in: "cookie",
          name: "session"
        }
      }
    }
  };

  return spec;
}

export function setupOpenAPIRoutes(app: Express) {
  // Generate and serve OpenAPI specification
  app.get("/openapi.json", (req, res) => {
    try {
      const spec = generateOpenAPISpec();
      res.json(spec);
    } catch (error) {
      res.status(500).json({ 
        error: "Failed to generate OpenAPI specification",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Serve Swagger UI
  app.get("/docs", (req, res) => {
    const swaggerHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BetFlow API Documentation</title>
  <link rel="stylesheet" type="text/css" href="https://unpkg.com/swagger-ui-dist@5.10.3/swagger-ui.css" />
  <style>
    html {
      box-sizing: border-box;
      overflow: -moz-scrollbars-vertical;
      overflow-y: scroll;
    }
    *, *:before, *:after {
      box-sizing: inherit;
    }
    body {
      margin:0;
      background: #fafafa;
    }
    .swagger-ui .topbar { display: none; }
    .swagger-ui .info { margin: 50px 0; }
    .swagger-ui .info .title { color: #3b4151; }
  </style>
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5.10.3/swagger-ui-bundle.js"></script>
  <script src="https://unpkg.com/swagger-ui-dist@5.10.3/swagger-ui-standalone-preset.js"></script>
  <script>
    window.onload = function() {
      const ui = SwaggerUIBundle({
        url: '/openapi.json',
        dom_id: '#swagger-ui',
        deepLinking: true,
        presets: [
          SwaggerUIBundle.presets.apis,
          SwaggerUIStandalonePreset
        ],
        plugins: [
          SwaggerUIBundle.plugins.DownloadUrl
        ],
        layout: "StandaloneLayout",
        tryItOutEnabled: true,
        requestInterceptor: (request) => {
          // Add CSRF token if available
          const csrfToken = document.querySelector('meta[name="csrf-token"]');
          if (csrfToken) {
            request.headers['X-CSRF-Token'] = csrfToken.getAttribute('content');
          }
          return request;
        },
        responseInterceptor: (response) => {
          // Log API responses for debugging
          console.log('API Response:', response);
          return response;
        }
      });
    }
  </script>
</body>
</html>`;
    
    res.setHeader('Content-Type', 'text/html');
    res.send(swaggerHtml);
  });

  // API documentation redirect
  app.get("/api-docs", (req, res) => {
    res.redirect("/docs");
  });
}