from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from engine.checkers import WebsiteMonitoringEngine
from engine.analyzer import AIWebAnalyzer
from pydantic import BaseModel
from typing import Dict, List, Optional
import time

app = FastAPI(title="Live Website Security & Uptime Monitoring Engine")

# Configure CORS for Frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class MonitoringResponse(BaseModel):
    url: str
    uptime: Dict
    ssl: Dict
    security_headers: Dict
    port_scan: Optional[Dict]
    risk_score: int
    ai_summary: str
    timestamp: str

@app.get("/monitor", response_model=MonitoringResponse)
async def monitor_site(url: str = Query(..., description="The URL of the website to monitor")):
    """End-to-end monitoring and security scan of a target URL."""
    
    # Check Uptime & Performance
    uptime_data = WebsiteMonitoringEngine.check_uptime(url)
    
    # Check SSL
    ssl_data = WebsiteMonitoringEngine.check_ssl(url)
    
    # Check Security Headers
    headers = uptime_data.get('headers', {})
    header_results = WebsiteMonitoringEngine.check_security_headers(headers)
    
    # Port Scan (limited for demo speed)
    port_scan_results = WebsiteMonitoringEngine.scan_common_ports(url) if uptime_data.get('status') == 'UP' else None
    
    # AI Analysis & Risk Scoring
    risk_score = AIWebAnalyzer.get_risk_score(uptime_data, ssl_data, header_results)
    ai_summary = AIWebAnalyzer.generate_incident_summary(url, uptime_data, ssl_data, risk_score)
    
    return {
        "url": url,
        "uptime": uptime_data,
        "ssl": ssl_data,
        "security_headers": header_results,
        "port_scan": port_scan_results,
        "risk_score": risk_score,
        "ai_summary": ai_summary,
        "timestamp": time.strftime("%Y-%m-%d %H:%M:%S")
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "Monitoring Engine"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
