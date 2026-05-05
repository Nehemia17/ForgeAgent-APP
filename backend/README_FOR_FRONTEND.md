# ForgeAgent AI Backend - Panduan Menjalankan

Backend ini menggunakan **FastAPI** dan **CrewAI** untuk menjalankan simulasi multi-agent secara riil. Frontend Next.js sekarang sudah terhubung ke API ini.

## Cara Menjalankan

1. **Instalasi Python:**
   Pastikan Anda memiliki Python 3.10 atau lebih baru.

2. **Setup Virtual Environment (Opsional tapi disarankan):**
   ```bash
   cd backend
   python -m venv venv
   # Windows:
   .\venv\Scripts\activate
   # Linux/Mac:
   source venv/bin/activate
   ```

3. **Install Dependensi:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Konfigurasi Environment:**
   - Copy file `.env.example` menjadi `.env`.
   - Masukkan API Key Anda (Gemini atau Groq) atau sesuaikan model ke Ollama lokal jika menggunakan AMD ROCm.

5. **Jalankan Server:**
   ```bash
   python -m app.main
   ```
   Server akan berjalan di `http://localhost:8000`.

## Integrasi dengan Frontend
Halaman Workspace di Next.js akan:
- Mengunggah file CSV ke `POST /upload`.
- Menghubungkan ke stream SSE di `GET /forge` untuk mendapatkan log real-time dari AI Agents.
