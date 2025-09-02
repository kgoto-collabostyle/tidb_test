FROM node:20-alpine

WORKDIR /app

RUN apk add --no-cache libc6-compat

RUN npm install -g @nestjs/cli

COPY docker-entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

EXPOSE 3000
ENTRYPOINT ["sh", "/usr/local/bin/entrypoint.sh"]
