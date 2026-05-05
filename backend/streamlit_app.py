import streamlit as st
import requests
import json
import time

st.set_page_config(page_title="ForgeAgent AI", page_icon="🔥", layout="wide")

st.title("🔥 ForgeAgent AI Dashboard")
st.markdown("Upload CSV, dan biarkan 3 Agent (Architect, Scientist, Strategist) bekerja secara otonom.")

# URL backend FastAPI
BASE_URL = "http://127.0.0.1:8000"

uploaded_file = st.file_uploader("Upload CSV Data", type=["csv"])

if uploaded_file is not None:
    if st.button("🚀 Start AI Pipeline"):
        st.info("Mengunggah file ke backend...")
        
        # 1. Upload File via POST /upload
        files = {"file": (uploaded_file.name, uploaded_file.getvalue(), "text/csv")}
        try:
            res = requests.post(f"{BASE_URL}/upload", files=files)
            res.raise_for_status()
            upload_data = res.json()
            file_path = upload_data["file_path"]
            st.success(f"✅ File berhasil diunggah! ({upload_data['rows']} baris x {upload_data['columns']} kolom)")
        except Exception as e:
            st.error(f"Gagal mengunggah file. Pastikan server FastAPI sudah jalan. Error: {e}")
            st.stop()
            
        st.markdown("---")
        st.subheader("🤖 Live Agent Progress")
        
        # UI Elements untuk stream
        log_box = st.empty()
        log_text = ""
        
        summary_box = st.empty()
        
        # 2. Trigger Pipeline via POST /forge (SSE Stream)
        try:
            with requests.post(f"{BASE_URL}/forge?file_path={file_path}", stream=True) as r:
                for line in r.iter_lines(decode_unicode=True):
                    if line and line.startswith("data:"):
                        try:
                            # Parse JSON event dari SSE
                            event = json.loads(line[5:].strip())
                            agent = event.get("agent", "Unknown")
                            status = event.get("status", "...")
                            msg = event.get("message", "")
                            
                            # Update log text
                            icon = "⚙️"
                            if agent == "Architect": icon = "🏗️"
                            elif agent == "Scientist": icon = "🔬"
                            elif agent == "Strategist": icon = "📊"
                            
                            log_text += f"{icon} **[{agent}]** *({status})* - {msg} \n\n"
                            log_box.markdown(log_text)
                            
                            # Tampilkan summary jika pipeline sudah selesai
                            if event.get("data") and "executive_summary" in event["data"]:
                                summary_box.markdown(f"## 📝 Executive Summary\n\n{event['data']['executive_summary']}")
                                
                        except json.JSONDecodeError:
                            pass
        except Exception as e:
            st.error(f"Gagal terhubung ke pipeline SSE. Error: {e}")
