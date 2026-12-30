# Builds the site as plain files. Nothing else from this stage ships.
FROM node:24-alpine AS build
WORKDIR /site
ENV NEXT_TELEMETRY_DISABLED=1 STATIC_EXPORT=true
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts
COPY . .
RUN npm run build && node docker/headers.mjs > headers.conf

# Serves them with nginx, without root rights.
FROM nginx:alpine-slim
COPY docker/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /site/headers.conf /etc/nginx/headers.conf
COPY --from=build /site/out /site
USER nginx
EXPOSE 3000
ENTRYPOINT ["nginx"]
