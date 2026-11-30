#--------------------------------------------------
# Build Vite App
#--------------------------------------------------

FROM node:24 AS build

WORKDIR /app

COPY ./package.json .
COPY ./package-lock.json .

RUN --mount=type=secret,id=npmrc \
    npm ci . --userconfig /run/secrets/npmrc

COPY ./ .

RUN npm run build

#--------------------------------------------------
# Build nginx Image
#--------------------------------------------------

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

COPY ./nginx.conf /etc/nginx/nginx.conf

COPY ./entrypoint.sh /entrypoint.sh

RUN chmod +x /entrypoint.sh

RUN addgroup -S appgroup && adduser -S appuser -G appgroup \
    && chown -R appuser:appgroup /usr/share/nginx/html \
    && chown -R appuser:appgroup /etc/nginx/nginx.conf \
    && chown -R appuser:appgroup /entrypoint.sh \
    && chown -R appuser:appgroup /var/cache/nginx \
    && chown -R appuser:appgroup /var/log/nginx \
    && chown -R appuser:appgroup /run

USER appuser

ENTRYPOINT ["/entrypoint.sh"]

CMD ["nginx", "-g", "daemon off;"]

EXPOSE 8080