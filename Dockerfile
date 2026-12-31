FROM ghcr.io/gohugoio/hugo:v0.173.1 AS build

ADD --chown=hugo:hugo . .

RUN hugo --minify

FROM lipanski/docker-static-website:latest

LABEL org.opencontainers.image.source="https://github.com/Coto-Studio/hugo-author-links.git"

ADD httpd.conf .

COPY --from=build /project/public .

CMD ["/busybox-httpd", "-f", "-v", "-p", "3000", "-c", "/home/static/httpd.conf"]
