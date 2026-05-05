import pandas as pd
import numpy as np

# Set seed agar data konsisten
np.random.seed(42)
n_rows = 1000

print(f"Generating {n_rows} rows of Technology Business data...")

data = {
    "company_id": [f"TECH-{1000+i}" for i in range(n_rows)],
    "employee_count": np.random.randint(10, 5000, n_rows).astype(float),
    "annual_revenue_usd": np.random.normal(5000000, 15000000, n_rows),
    "rd_budget_usd": np.random.normal(1000000, 3000000, n_rows),
    "server_uptime_pct": np.random.uniform(98.0, 99.999, n_rows),
    "cybersecurity_score": np.random.randint(40, 100, n_rows).astype(float),
    "cloud_provider": np.random.choice(["AWS", "GCP", "Azure", "On-Premise", None], n_rows),
    "churn_rate_pct": np.random.uniform(1.0, 15.0, n_rows),
    # Target prediksi: apakah perusahaan akan mengadopsi AI lanjutan (1 = Ya, 0 = Tidak)
    "ai_adopted": np.random.choice([0, 1], n_rows, p=[0.4, 0.6]) 
}

df = pd.DataFrame(data)

# Inject data kotor (Missing values) untuk dibersihkan oleh Agent Architect
for col in ["annual_revenue_usd", "rd_budget_usd", "cybersecurity_score"]:
    mask = np.random.random(n_rows) < 0.08  # 8% missing
    df.loc[mask, col] = np.nan

# Inject duplikat data
duplicates = df.sample(50)
df = pd.concat([df, duplicates], ignore_index=True)

# Acak baris
df = df.sample(frac=1).reset_index(drop=True)

csv_path = "tech_business_data.csv"
df.to_csv(csv_path, index=False)

print(f"✅ Data berhasil dibuat di '{csv_path}' dengan {len(df)} baris (termasuk duplikat).")
print(f"Missing values:\n{df.isnull().sum()}")
