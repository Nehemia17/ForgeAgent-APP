#!/bin/bash
set -e
sudo apt update && sudo apt install -y python3-pip python3-venv curl
python3 -m venv ~/vllm_env
source ~/vllm_env/bin/activate
pip install --upgrade pip
pip install vllm transformers huggingface_hub hf_transfer
export HF_HUB_ENABLE_HF_TRANSFER=1
python3 -c "from huggingface_hub import snapshot_download; snapshot_download('Qwen/Qwen2.5-Coder-32B-Instruct-AWQ'); snapshot_download('Qwen/Qwen2.5-32B-Instruct-AWQ')"
echo "✅ Setup Selesai!"
