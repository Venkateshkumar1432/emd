FROM node:18

# Set working directory
WORKDIR /app

# Copy only package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all files
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Expose correct port for attendance service
EXPOSE 4005

# Run Prisma migrations before starting
CMD npx prisma migrate deploy && node src/index.js
