#!/bin/bash
docker rm -f vllm-coder vllm-strategy 2>/dev/null || true

docker run -d --name vllm-coder -p 8001:8001 \
  --device /dev/kfd --device /dev/dri --group-add video \
  --ipc=host \
  -v ~/.cache/huggingface:/root/.cache/huggingface \
  rocm/vllm:latest \
  vllm serve Qwen/Qwen2.5-Coder-32B-Instruct-AWQ \
  --host 0.0.0.0 --port 8001 --gpu-memory-utilization 0.40 \
  --max-model-len 8192 --dtype auto --quantization awq \
  --trust-remote-code --api-key forgeagent-secret-key

docker run -d --name vllm-strategy -p 8002:8002 \
  --device /dev/kfd --device /dev/dri --group-add video \
  --ipc=host \
  -v ~/.cache/huggingface:/root/.cache/huggingface \
  rocm/vllm:latest \
  vllm serve Qwen/Qwen2.5-32B-Instruct-AWQ \
  --host 0.0.0.0 --port 8002 --gpu-memory-utilization 0.40 \
  --max-model-len 8192 --dtype auto --quantization awq \
  --trust-remote-code --api-key forgeagent-secret-key

echo "✅ Server vLLM sedang dijalankan dengan konfigurasi VRAM 40%!"
