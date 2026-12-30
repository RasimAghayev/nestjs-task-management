# Node.js 26 "Lithium" (Active LTS), pinned by digest.
FROM node:26.15.1@sha256:92161bd46fb90ae229ff170d73c37f231bb152f52d2264b72b8ac5d00c760f21

WORKDIR /app

# Install exactly what package-lock.json pins.
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build

EXPOSE 3000

# Database settings: DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD, DB_DATABASE. HTTP port: PORT.
CMD ["node", "dist/main"]
