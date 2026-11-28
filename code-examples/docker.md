# Docker

```bash
git clone https://github.com/MacTian/FreeAI-Gateway.git
cd FreeAI-Gateway
docker build -f web/Dockerfile -t freeai-gateway:latest .
docker compose -f web/docker-compose.yml up -d
```

Open `http://localhost:3013`.

The compose file stores data in the `freeai_gateway_data` volume mounted at `/root/.chat2api`. If you set `FREEAIGATEWAY_DATA` to a different container path, update the volume mount in `web/docker-compose.yml` to the same path.
