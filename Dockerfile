# The build is already in out/, from "tsugo build --target linux-x64", so that the files at the edge and the server are the same.
FROM gcr.io/distroless/cc-debian12:nonroot

WORKDIR /app
COPY out/server ./
COPY out/public ./public

EXPOSE 3000
CMD ["./server"]
