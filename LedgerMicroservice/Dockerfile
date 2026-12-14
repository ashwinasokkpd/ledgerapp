FROM eclipse-temurin:21-jre
WORKDIR /ledger-microservice
LABEL maintainer="Ashwin <ashwin.asok.kpd@gmail.com>"
COPY target/ledger-microservice.jar .
COPY .env .
ENTRYPOINT  ["java","-jar","ledger-microservice.jar"]
