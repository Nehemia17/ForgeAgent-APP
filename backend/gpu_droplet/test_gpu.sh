#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════════
# ForgeAgent AI – Quick Test: verify both vLLM servers respond
# ═══════════════════════════════════════════════════════════════════

API_KEY="forgeagent-secret-key"

echo "🧪 Testing Code Model (port 8001)..."
curl -s http://localhost:8001/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "Qwen/Qwen2.5-Coder-32B-Instruct-AWQ",
    "messages": [{"role": "user", "content": "Write a Python function that reads a CSV and returns the count of missing values per column."}],
    "max_tokens": 256,
    "temperature": 0.1
  }' | python3 -m json.tool

echo ""
echo "═══════════════════════════════════════════════════════════════"
echo ""

echo "🧪 Testing Strategy Model (port 8002)..."
curl -s http://localhost:8002/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "Qwen/Qwen2.5-32B-Instruct-AWQ",
    "messages": [{"role": "user", "content": "Write a 3-sentence executive summary about the importance of data quality in AI systems."}],
    "max_tokens": 256,
    "temperature": 0.6
  }' | python3 -m json.tool

echo ""
echo "✅ If both returned JSON responses, your GPU droplet is ready!"
echo "   Now update your backend .env with the droplet IP."
