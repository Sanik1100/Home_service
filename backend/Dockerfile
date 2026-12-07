
# Stage 1: Install production dependencies
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

# Stage 2: Production runtime
FROM node:22-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production

# Install available Alpine security updates
RUN apk upgrade --no-cache

# Copy application and production dependencies
COPY --from=build /app ./

# Remove npm and npx from the final runtime filesystem
RUN rm -rf /usr/local/lib/node_modules/npm \
    /usr/local/lib/node_modules/corepack \
    /usr/local/bin/npm \
    /usr/local/bin/npx \
    /usr/local/bin/corepack \
    /usr/local/bin/yarn \
    /usr/local/bin/yarnpkg \
    /usr/local/bin/pnpm \
    /usr/local/bin/pnpx

EXPOSE 5000

CMD ["node", "server.js"]
