FROM node:26.12.1 AS build-stage
WORKDIR /var/www
USER node
EXPOSE 3000
CMD ["sh", "-c", "npm install && npm run start:dev"]
