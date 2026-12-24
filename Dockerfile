# Stage 1: Build static Astro site
FROM node:22-alpine AS builder
WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
ARG SITE_URL=https://alparibroker.com
ARG GSC_VERIFICATION=""
ENV SITE_URL=$SITE_URL
ENV GSC_VERIFICATION=$GSC_VERIFICATION
RUN pnpm build

# Stage 2: Serve static dist/ with NGINX on port 80
FROM nginx:alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
