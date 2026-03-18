import socket
import ssl
import time
import requests
from datetime import datetime
from urllib.parse import urlparse

class WebsiteMonitoringEngine:
    """Core engine for uptime, SSL, and security header checks."""

    @staticmethod
    def check_uptime(url: str):
        """Checks if the website is UP and returns response time."""
        if not url.startswith(('http://', 'https://')):
            url = 'https://' + url
        
        try:
            start_time = time.time()
            response = requests.get(url, timeout=10)
            end_time = time.time()
            
            response_time_ms = round((end_time - start_time) * 1000, 2)
            
            return {
                "status": "UP" if response.status_code < 400 else "DOWN",
                "status_code": response.status_code,
                "response_time_ms": response_time_ms,
                "headers": dict(response.headers)
            }
        except Exception as e:
            return {
                "status": "DOWN",
                "error": str(e),
                "response_time_ms": -1
            }

    @staticmethod
    def check_ssl(hostname: str):
        """Checks SSL certificate validity and expiry."""
        # Strip protocol and path if necessary
        parsed_url = urlparse(hostname if hostname.startswith('http') else 'https://' + hostname)
        hostname = parsed_url.hostname or hostname

        context = ssl.create_default_context()
        try:
            with socket.create_connection((hostname, 443), timeout=5) as sock:
                with context.wrap_socket(sock, server_hostname=hostname) as ssock:
                    cert = ssock.getpeercert()
                    
                    # Target expiry
                    expiry_date_str = cert['notAfter']
                    expiry_date = datetime.strptime(expiry_date_str, '%b %d %H:%M:%S %Y %Z')
                    days_remaining = (expiry_date - datetime.utcnow()).days
                    
                    return {
                        "issuer": dict(x[0] for x in cert['issuer'])['commonName'],
                        "version": cert['version'],
                        "expiry_date": expiry_date_str,
                        "days_to_expiry": days_remaining,
                        "status": "HEALTHY" if days_remaining > 30 else "WARNING" if days_remaining > 0 else "EXPIRED"
                    }
        except Exception as e:
            return {"status": "ERROR", "error": str(e)}

    @staticmethod
    def check_security_headers(headers: dict):
        """Analyzes presence and quality of security headers."""
        important_headers = {
            "Content-Security-Policy": "CSP protects against XSS and injection attacks.",
            "Strict-Transport-Security": "HSTS ensures all connections are over HTTPS.",
            "X-Frame-Options": "Prevents clickjacking attacks.",
            "X-Content-Type-Options": "Prevents MIME-type sniffing.",
            "Referrer-Policy": "Controls how much referrer information is leaked.",
            "Permissions-Policy": "Restricts browser features like camera and location."
        }
        
        results = {}
        for header, description in important_headers.items():
            value = headers.get(header) or headers.get(header.lower())
            results[header] = {
                "present": value is not None,
                "value": value,
                "description": description
            }
        
        return results

    @staticmethod
    def scan_common_ports(hostname: str):
        """Quickly scans common ports for exposure."""
        common_ports = [21, 22, 23, 25, 53, 80, 110, 443, 3306, 3389, 8080]
        results = {}
        
        # Strip protocol if necessary
        parsed_url = urlparse(hostname if hostname.startswith('http') else 'https://' + hostname)
        hostname = parsed_url.hostname or hostname

        for port in common_ports:
            try:
                with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
                    s.settimeout(1)
                    result = s.connect_ex((hostname, port))
                    results[port] = "OPEN" if result == 0 else "CLOSED"
            except Exception:
                results[port] = "UNREACHABLE"
        
        return results
