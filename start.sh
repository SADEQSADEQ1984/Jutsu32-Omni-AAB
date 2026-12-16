#!/data/data/com.termux/files/usr/bin/bash
pkill -f "smart_server|llama-server" 2>/dev/null
cd ~/omni_aab/app/src/main/assets && nohup python3 smart_server.py > server.log 2>&1 &
nohup ~/llama.cpp/build/bin/llama-server -m ~/models/Qwen2.5-7B-Instruct-Q4_K_M.gguf --port 8088 --host 127.0.0.1 -c 4096 -t 4 > ~/llama.log 2>&1 &
echo "✅ تم تشغيل نوى AI بنجاح على http://127.0.0.1:8087"
