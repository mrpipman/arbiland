# Multi-stage Dockerfile for TaskFlow PWA
FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS dependencies
WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci --only=production && npm cache clean --force

# Copy all dependencies for build stage
FROM base AS build-deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# Build the application
FROM build-deps AS builder
WORKDIR /app

# Copy source code
COPY . .

# Build arguments
ARG NODE_VERSION=20
ARG BUILD_DATE
ARG VCS_REF

# Set build environment
ENV NODE_ENV=production
ENV VITE_BUILD_TIME=$BUILD_DATE
ENV VITE_GIT_SHA=$VCS_REF

# Build client and server
RUN npm run build

# Production image
FROM node:20-alpine AS production

# Install security updates and required packages
RUN apk update && apk upgrade && \
    apk add --no-cache \
    curl \
    dumb-init \
    && rm -rf /var/cache/apk/*

# Create app user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S taskflow -u 1001

# Set working directory
WORKDIR /app

# Copy production dependencies
COPY --from=dependencies --chown=taskflow:nodejs /app/node_modules ./node_modules

# Copy built application
COPY --from=builder --chown=taskflow:nodejs /app/dist ./dist
COPY --from=builder --chown=taskflow:nodejs /app/package.json ./package.json

# Copy additional required files
COPY --from=builder --chown=taskflow:nodejs /app/drizzle.config.ts ./drizzle.config.ts

# Add metadata labels
LABEL maintainer="TaskFlow Team"
LABEL version="1.0.0"
LABEL description="TaskFlow Sports Betting PWA"
LABEL build-date=$BUILD_DATE
LABEL vcs-ref=$VCS_REF

# Set environment variables
ENV NODE_ENV=production
ENV PORT=5000
ENV HOST=0.0.0.0

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD curl -f http://localhost:5000/api/health || exit 1

# Expose port
EXPOSE 5000

# Switch to non-root user
USER taskflow

# Use dumb-init to handle signals properly
ENTRYPOINT ["dumb-init", "--"]

# Start the application
CMD ["node", "dist/index.js"]

# Development image
FROM build-deps AS development
WORKDIR /app

# Install development dependencies
RUN npm ci

# Copy source code
COPY . .

# Expose development port
EXPOSE 5000

# Development command
CMD ["npm", "run", "dev"]