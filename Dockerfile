# syntax=docker/dockerfile:1

# Build stage
FROM node:22-alpine AS builder

# Install pnpm
RUN npm install -g pnpm

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Canonical origin used for canonical URLs, sitemap, RSS and Open Graph tags.
# Defaults to https://samuelmf.com in src/lib/seo.ts when not supplied.
ARG SITE_URL=
ENV VITE_SITE_URL=${SITE_URL}

# Build the static site (all routes are prerendered)
RUN pnpm build

# Production stage
FROM nginx:alpine

# Copy built static files
COPY --from=builder /app/build /usr/share/nginx/html

# nginx config for the prerendered SvelteKit static site.
# - extensionless deep links (/portfolio/paced -> portfolio/paced.html)
# - real 404 status with /404.html
# - immutable caching for hashed _app assets, short caching for other files
RUN printf '%s\n' \
    'server {' \
    '    listen 80;' \
    '    listen [::]:80;' \
    '    server_name _;' \
    '    root /usr/share/nginx/html;' \
    '    index index.html;' \
    '' \
    '    gzip on;' \
    '    gzip_vary on;' \
    '    gzip_min_length 1024;' \
    '    gzip_types text/plain text/css application/javascript application/json application/xml application/rss+xml image/svg+xml;' \
    '' \
    '    # Redirect trailing-slash URLs to the canonical extensionless form.' \
    '    location ~ ^(.+)/$ {' \
    '        return 301 $1$is_args$args;' \
    '    }' \
    '' \
    '    location / {' \
    '        try_files $uri $uri.html $uri/index.html $uri/ =404;' \
    '    }' \
    '' \
    '    error_page 404 /404.html;' \
    '    location = /404.html {' \
    '        internal;' \
    '    }' \
    '' \
    '    # Content-hashed build assets can be cached forever.' \
    '    location ^~ /_app/immutable/ {' \
    '        try_files $uri =404;' \
    '        expires 1y;' \
    '        add_header Cache-Control "public, max-age=31536000, immutable";' \
    '    }' \
    '' \
    '    # Other build files (version.json, etc.) revalidate on each request.' \
    '    location ^~ /_app/ {' \
    '        try_files $uri =404;' \
    '        add_header Cache-Control "public, max-age=0, must-revalidate";' \
    '    }' \
    '' \
    '    # Feeds and sitemap should be refreshed on each deploy.' \
    '    location ~* ^/(sitemap\.xml|rss\.xml|robots\.txt)$ {' \
    '        try_files $uri =404;' \
    '        add_header Cache-Control "public, max-age=0, must-revalidate";' \
    '    }' \
    '' \
    '    # Static files are not content-hashed, so cache for a week rather than forever.' \
    '    location ~* \.(?:js|css|png|jpe?g|gif|ico|svg|webp|avif|woff2?|pdf|json)$ {' \
    '        try_files $uri =404;' \
    '        expires 7d;' \
    '        add_header Cache-Control "public, max-age=604800";' \
    '    }' \
    '}' > /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
