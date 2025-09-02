FROM mysql:8.0

ARG TZ=Asia/Tokyo
ENV TZ=${TZ}

ENV MYSQL_DATABASE=test \
    MYSQL_ROOT_PASSWORD=password \
    MYSQL_USER=app \
    MYSQL_PASSWORD=app_password

COPY ./data/ /docker-entrypoint-initdb.d/

COPY ./conf.d/ /etc/mysql/conf.d/

# ヘルスチェック（起動完了を検知）
HEALTHCHECK --interval=10s --timeout=5s --retries=10 \
  CMD mysqladmin ping -h 127.0.0.1 -uroot -p$MYSQL_ROOT_PASSWORD || exit 1

EXPOSE 3306
