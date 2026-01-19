# ---------- Builder stage ----------
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src

RUN npm run build

# ---------- Production stage ----------
FROM node:20-alpine AS release
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install prod dependencies AS ROOT
RUN npm ci --omit=dev

# Copy built output
COPY --from=builder /app/dist ./dist

# Create non-root user AFTER filesystem is ready
RUN addgroup -S appgroup \
 && adduser -S appuser -G appgroup \
 && chown -R appuser:appgroup /app

USER appuser

EXPOSE 3000
CMD ["node", "dist/index.js"]
