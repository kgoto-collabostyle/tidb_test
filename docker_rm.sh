# コンテナ削除
docker rm -f $(docker ps -aq)

# イメージ削除
docker rmi -f $(docker images -aq)

# ネットワーク削除
docker network prune -f

# ボリューム削除（重要データ注意）
docker volume prune -af
