docker buildx build --target export \
  --output type=local,dest=./artifacts \
  -f Dockerfile.build .

mkdir -p amd64
cp artifacts/amd64/hoodik amd64/hoodik

docker build --build-arg BIN_DIR=amd64 -t hoodik:unstable .
