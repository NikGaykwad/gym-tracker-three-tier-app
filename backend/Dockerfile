# FROM node:18
# WORKDIR /app
# COPY package.json ./
# RUN npm install
# COPY . .
# EXPOSE 5000
# CMD ["npm", "start"]

# -------- Stage 1: Builder --------
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# If TypeScript or build steps:
# RUN npm run build


# -------- Stage 2: Production --------
FROM node:18-alpine AS production
WORKDIR /app

# Copy ONLY package.json for installing prod deps
COPY package*.json ./
RUN npm install --omit=dev

# Copy ONLY required code from builder stage
COPY --from=builder /app ./

EXPOSE 5000
CMD ["node", "server.js"]
