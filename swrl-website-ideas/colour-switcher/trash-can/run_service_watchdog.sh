#!/bin/bash
# Keep the on-demand USDZ service up: restart it if it exits for any reason.
cd "$(dirname "$0")"
while true; do
  echo "[$(date +%H:%M:%S)] starting usdz_service.py" >> usdz-service.log
  ~/workspace/.venv-tools/bin/python usdz_service.py >> usdz-service.log 2>&1
  echo "[$(date +%H:%M:%S)] usdz_service.py exited (code $?) — restarting in 2s" >> usdz-service.log
  sleep 2
done
