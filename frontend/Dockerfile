# FROM node:18
# WORKDIR /app
# COPY package.json ./
# RUN npm install
# COPY . .
# EXPOSE 3000
# CMD ["npm", "start"]

# ----------------------------------------
# Stage 1: The Builder
# (This part compiles your code)
# ----------------------------------------
FROM node:18-alpine AS builder

WORKDIR /app

# 1. Install Dependencies
COPY package*.json ./
RUN npm install

# 2. Copy Source Code
COPY . .

# 3. Build the App (Creates a 'build' folder with static HTML/JS)
RUN npm run build


# ----------------------------------------
# Stage 2: The Server (Nginx)
# (This part actually runs the app)
# ----------------------------------------
FROM nginx:alpine

# 1. Copy the 'build' folder from Stage 1 to Nginx
#    (We leave all the heavy Node stuff behind!)
COPY --from=builder /app/build /usr/share/nginx/html

# 2. Expose the standard web port
EXPOSE 80

# 3. Start Nginx
CMD ["nginx", "-g", "daemon off;"]
