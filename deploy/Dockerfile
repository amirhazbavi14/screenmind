FROM python:3.11-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    tesseract-ocr libgl1 libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY core-py /app/core-py
RUN pip install --no-cache-dir -e "/app/core-py[server]"

ENV SCREENMIND_DATA_DIR=/data
VOLUME /data
EXPOSE 8765

CMD ["screenmind", "serve", "--host", "0.0.0.0", "--port", "8765"]
