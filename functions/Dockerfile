FROM node:20-bookworm-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts \
    && npm cache clean --force

COPY lib ./lib

ENV NODE_ENV=production
ENV PORT=3000
ENV WHATSAPP_ENABLED=false

EXPOSE 3000

USER node

CMD ["node", "lib/server.js"]
