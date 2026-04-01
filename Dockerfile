# Build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM nginx:stable-alpine
# Copy built files to Nginx public directory
COPY --from=build /app/dist /usr/share/nginx/html
# Create /data directory for volume mounting
RUN mkdir -p /usr/share/nginx/html/data
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
