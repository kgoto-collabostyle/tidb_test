FROM python:3.11-slim

WORKDIR /app/project

RUN apt-get update && apt-get install -y --no-install-recommends netcat-openbsd && rm -rf /var/lib/apt/lists/*

COPY requirements.txt ./

RUN python -m venv /venv \
 && /venv/bin/pip install --no-cache-dir -r requirements.txt

COPY . .

COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

ENV VIRTUAL_ENV=/venv
ENV PATH="/venv/bin:${PATH}"

EXPOSE 8000
ENTRYPOINT ["/entrypoint.sh"]
CMD ["/bin/bash"]
