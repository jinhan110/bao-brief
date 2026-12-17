# 플랜 B: 무료 GitHub Actions에서 중국 사이트가 막힐 때 쓰는 자체 서버용. collector 폴더에서: docker build -f server/Dockerfile -t bao-collector .
FROM mcr.microsoft.com/playwright/python:v1.49.1-jammy
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY collector.py .
CMD ["python", "collector.py"]
