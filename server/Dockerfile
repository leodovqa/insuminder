FROM node:20-bookworm-slim

WORKDIR /app

RUN apt-get update && apt-get install -y python3 make g++ curl && rm -rf /var/lib/apt/lists/* \
    && mkdir -p /tmp/node-headers \
    && curl -fsSL https://nodejs.org/download/release/$(node -v)/node-$(node -v)-headers.tar.gz | tar -xz --strip-components=1 -C /tmp/node-headers

COPY package*.json ./
RUN npm install
RUN npm_config_nodedir=/tmp/node-headers npm rebuild sqlite3 --build-from-source && rm -rf /tmp/node-headers

COPY . .

EXPOSE 5000

ENV PORT=5000
ENV DB_PATH=/app/data/insuminder.db

CMD ["node", "--watch", "src/index.js"]
