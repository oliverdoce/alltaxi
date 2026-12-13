# Build stage
FROM node:22-slim AS builder

WORKDIR /app

# Copy package files
COPY package.json ./

# Install dependencies (using regular install to handle missing lockfile)
# We use --legacy-peer-deps to handle the Vite version conflicts
RUN npm install --legacy-peer-deps

# Copy project files
COPY . .

# Build the project (Frontend + Server + Obfuscation)
RUN npm run build

# Production stage
FROM node:22-slim

WORKDIR /app

# Copy built assets and server from builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules

# Set environment variables
ENV NODE_ENV=production
ENV PORT=8080

# Expose the port
EXPOSE 8080

# Start the application
CMD ["node", "dist/index.js"]
