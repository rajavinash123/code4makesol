FROM node:18-alpine

WORKDIR /app

# Install production dependencies only
COPY package*.json ./
RUN npm install --production

# Copy source
COPY . .

ENV PORT=5000
EXPOSE 5000

CMD ["node", "server.js"]
