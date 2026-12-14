FROM node:22-slim AS builder
LABEL maintainer="Ashwin <ashwin.asok.kpd@gmail.com>"
WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
ENV VITE_API_URL=/api
RUN npm run build

FROM nginx:alpine
RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /app/dist /usr/share/nginx/html
COPY default.conf.template /etc/nginx/templates/default.conf.template
ENV BACKEND_URL=13.210.68.180:8100

ENV NGINX_ENVSUBST_FILTER=BACKEND_URL
EXPOSE 80
#ENTRYPOINT [ "nginx","-g","daemon off;" ]
