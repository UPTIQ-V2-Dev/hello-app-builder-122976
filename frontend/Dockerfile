FROM node:22.17.0-alpine
# Enable both npm and pnpm support
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

RUN apk add --no-cache openssl
RUN apk add --no-cache git
RUN apk add --no-cache rsync

# Create group and modify existing node user to match Kubernetes security context
RUN addgroup -g 3000 appgroup && \
    adduser node appgroup

# Increase file watcher limit
RUN echo fs.inotify.max_user_watches=524288 | tee -a /etc/sysctl.conf

COPY entrypoint.preview.sh /entrypoint.preview.sh
RUN chmod +x /entrypoint.preview.sh

# Switch to non-root user
USER node

WORKDIR /app/project

COPY package.json .
# Copy both lock files if they exist
COPY pnpm-lock.yaml* .
COPY package-lock.json* .
# Try pnpm first, fallback to npm
RUN if [ -f pnpm-lock.yaml ]; then pnpm install; else npm install; fi

EXPOSE 3000

ENTRYPOINT ["/entrypoint.preview.sh"]

