FROM eclipse-temurin:21-jre
WORKDIR /api-gateway
LABEL maintainer="Ashwin <ashwin.asok.kpd@gmail.com>"
COPY target/api-gateway.jar .
COPY .env .
ENTRYPOINT  ["java","-jar","api-gateway.jar"]
