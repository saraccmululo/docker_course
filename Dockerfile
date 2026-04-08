FROM node:13-alpine

# Create app directory
RUN mkdir -p /home/app

# Copy app code into container
COPY ./app /home/app

# Set working directory
WORKDIR /home/app

# Install dependencies
RUN npm install

# Expose port for Node app
EXPOSE 3000

# Start Node app
CMD ["node", "server.js"]