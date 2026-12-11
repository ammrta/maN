FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json ./
COPY public ./public
COPY worker ./worker
COPY vendor ./vendor
COPY drizzle ./drizzle
COPY railway ./railway
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "railway/server.mjs"]
