FROM node:18-alpine

WORKDIR /app

COPY backend/package*.json /app/backend/
RUN cd /app/backend && npm install

COPY package*.json /app/
RUN npm ci

COPY . /app/

RUN npm run build:css

EXPOSE 3000

CMD ["node", "/app/backend/server.js"]
