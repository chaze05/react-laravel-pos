FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy dependency files first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all project files
COPY . .

# Expose Vite dev server
EXPOSE 5173

# Run dev server with host enabled (VERY IMPORTANT for Docker)
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]