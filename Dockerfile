# ----------- BUILD STAGE -----------
FROM node:20-alpine AS builder

WORKDIR /app

# Install deps first (better caching)
COPY package*.json ./
RUN npm install

# Copy source
COPY tsconfig.json ./
COPY src ./src

# Build TypeScript
RUN npm run build


# ----------- RUNTIME STAGE -----------
FROM node:20-alpine

WORKDIR /app

# Copy only production deps
COPY package*.json ./
RUN npm install --omit=dev

# Copy built JS
COPY --from=builder /app/dist ./dist

# App runs on 8080
EXPOSE 8080

# Start service
CMD ["npm", "start"]
