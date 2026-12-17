#!/data/data/com.termux/files/usr/bin/bash
termux-wake-lock 2>/dev/null
pkill -f llama-server 2>/dev/null
pkill -f smart_server.py 2>/dev/null
sleep 1

echo "Starting Local AI Engine (Port 8088)..."
nohup /data/data/com.termux/files/home/llama.cpp/build/bin/llama-server -m /data/data/com.termux/files/home/models/qwen2.5-1.5b-instruct-q4_k_m.gguf --host 127.0.0.1 --port 8088 -t 4 -c 2048 > /data/data/com.termux/files/home/omni_aab/backend/llama.log 2>&1 &

sleep 2
echo "Starting NAWA Smart Server (Port 8087)..."
nohup python3 /data/data/com.termux/files/home/omni_aab/backend/smart_server.py > /data/data/com.termux/files/home/omni_aab/backend/server.log 2>&1 &

sleep 1
echo "=== NAWA FULL SYSTEM IS LIVE ==="
