from typing import List, Dict

class AIWebAnalyzer:
    """Simulated AI engine for root cause suggestion and risk scoring."""

    @staticmethod
    def get_risk_score(uptime_data: Dict, ssl_data: Dict, header_results: Dict):
        """Calculates a safety score (0-100) based on numerous factors."""
        score = 100
        
        # Uptime Influence
        if uptime_data.get('status') == 'DOWN':
            score -= 50
        
        # SSL Influence
        if ssl_data.get('status') == 'EXPIRED':
            score -= 30
        elif ssl_data.get('status') == 'WARNING':
            score -= 15
        
        # Header Influence
        missing_headers = [h for h, data in header_results.items() if not data['present']]
        score -= len(missing_headers) * 5
        
        return max(0, min(100, score))

    @staticmethod
    def suggest_root_cause(error_message: str):
        """Heuristically determines the root cause of a failure."""
        if not error_message:
            return "No error detected."
        
        error_lower = error_message.lower()
        
        if "connection refused" in error_lower or "unreachable" in error_lower:
            return "Network/Firewall Issue"
        elif "timeout" in error_lower:
            return "Server Overload / High Latency / Firewall"
        elif "dns" in error_lower or "name or service not known" in error_lower:
            return "DNS Misconfiguration / Domain Expiration"
        elif "certificate" in error_lower or "ssl" in error_lower:
            return "SSL/TLS Configuration Error"
        elif "403" in error_lower or "forbidden" in error_lower:
            return "Access Denied / WAF Blocking"
        elif "500" in error_lower or "internal server error" in error_lower:
            return "Application/Server Logic Failure"
        
        return "Unknown Configuration Error"

    @staticmethod
    def generate_incident_summary(url: str, uptime_data: Dict, ssl_data: Dict, score: int):
        """Generates a human-readable summary of the site's status."""
        status = uptime_data.get('status', 'UNKNOWN')
        
        summary = f"**{url}** is currently **{status}** with a security risk score of **{score}/100**."
        
        if status == "DOWN":
            cause = AIWebAnalyzer.suggest_root_cause(uptime_data.get('error', ''))
            summary += f" **Action Required:** Immediate investigation into potential {cause} is advised."
        
        if ssl_data.get('days_to_expiry', 100) < 15:
            summary += f" **SSL Alert:** Certificate expires in {ssl_data.get('days_to_expiry')} days."
        
        return summary
