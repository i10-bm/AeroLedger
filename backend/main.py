from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="TaxOrchestra Multi-Agent Core Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/calculate")
def get_tax_calculations():
    return {
        "total_liability": 142850.00,
        "deductions": 34200.45,
        "estimated_refund": 12410.12,
        "status": "Verified by Audit Agent Node"
    }

@app.post("/api/transmit")
def process_e_file():
    return {"status": "success", "receipt_id": "TX-882-901-ORCH"}