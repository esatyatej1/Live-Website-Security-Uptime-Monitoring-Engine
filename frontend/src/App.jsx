import React, { useState, useEffect } from 'react';
import {
    Shield,
    Activity,
    Globe,
    Lock,
    Cpu,
    Clock,
    AlertTriangle,
    CheckCircle,
    BarChart3,
    Search,
    ExternalLink,
    ChevronRight,
    Fingerprint
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const App = () => {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(null);
    const [history, setHistory] = useState([]);

    const handleMonitor = async (e) => {
        e?.preventDefault();
        if (!url) return;

        setLoading(true);
        try {
            const response = await fetch(`http://localhost:8000/monitor?url=${encodeURIComponent(url)}`);
            const result = await response.json();
            setData(result);

            // Update local history for checking graph
            const newHistoryItem = {
                name: new Date().toLocaleTimeString(),
                time: result.uptime.response_time_ms > 0 ? result.uptime.response_time_ms : null
            };
            setHistory(prev => [...prev.slice(-9), newHistoryItem]);

        } catch (err) {
            console.error("Failed to fetch monitoring data:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app-container">
            {/* Search Header */}
            <header className="header animate-in">
                <div className="logo-section">
                    <h1>LIVE OBSERVABILITY ENGINE</h1>
                    <p className="label">SOC-GRADE MONITORING ENGINE</p>
                </div>

                <form className="search-section" onSubmit={handleMonitor}>
                    <input
                        type="text"
                        placeholder="Enter website URL (e.g. google.com)"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        disabled={loading}
                    />
                    <button type="submit" disabled={loading}>
                        {loading ? 'ANALYZING...' : 'SCAN ASSETS'}
                    </button>
                </form>
            </header>

            {data ? (
                <div className="dashboard-grid">

                    {/* Uptime Card */}
                    <div className="card status-card animate-in">
                        <div className="label">Endpoint Status</div>
                        <div className={`status-indicator ${data.uptime.status.toLowerCase()}`}>
                            {data.uptime.status === 'UP' ? <CheckCircle size={32} /> : <AlertTriangle size={32} />}
                            {data.uptime.status}
                        </div>
                        <div className="label" style={{ marginTop: '1rem' }}>HTTP Code</div>
                        <div className="metric-value">{data.uptime.status_code || '--'}</div>
                        <div className="ai-suggestion">
                            <p style={{ fontSize: '0.8rem' }}><strong>Latest Root Cause Analysis:</strong></p>
                            <p style={{ fontSize: '0.75rem', marginTop: '0.4rem' }}>{data.ai_summary.split('**Action Required:**')[1] || "All systems nominal."}</p>
                        </div>
                    </div>

                    {/* Performance Chart */}
                    <div className="card performance-card animate-in" style={{ animationDelay: '0.1s' }}>
                        <div className="label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span>Response Time Performance (ms)</span>
                            <Activity size={18} className="text-secondary" />
                        </div>
                        <div style={{ height: '240px', width: '100%', marginTop: '1rem' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={history.length > 0 ? history : [{ name: '00:00', time: 0 }]}>
                                    <defs>
                                        <linearGradient id="colorTime" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#00f2fe" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#00f2fe" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1a1f29', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                                        itemStyle={{ color: '#00f2fe' }}
                                    />
                                    <Area type="monotone" dataKey="time" stroke="#00f2fe" fillOpacity={1} fill="url(#colorTime)" strokeWidth={3} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* AI Summary Banner */}
                    <div className="card ai-summary-card animate-in" style={{ animationDelay: '0.2s' }}>
                        <div className="label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Fingerprint size={16} /> AI Observation Summary
                        </div>
                        <p style={{ fontSize: '1.2rem', marginTop: '0.8rem', color: '#fff' }}>{data.ai_summary.replace(/\*\*/g, '')}</p>
                    </div>

                    {/* SSL & Security Posture */}
                    <div className="card security-card animate-in" style={{ animationDelay: '0.3s' }}>
                        <div className="label">Security Posture Analysis</div>
                        <div style={{ marginTop: '1rem' }}>
                            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <div>
                                        <div className="label">SSL Health</div>
                                        <div style={{ color: data.ssl.days_to_expiry > 30 ? 'var(--success)' : 'var(--warning)', fontWeight: 700 }}>
                                            {data.ssl.status}: Expires in {data.ssl.days_to_expiry} days
                                        </div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '4px' }}>{data.ssl.issuer}</div>
                                    </div>
                                    <Lock size={24} color={data.ssl.days_to_expiry > 30 ? 'var(--success)' : 'var(--warning)'} />
                                </div>

                                <div className="label" style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '1rem' }}>Active Ports Scan</div>
                                <div className="port-grid">
                                    {data.port_scan ? Object.entries(data.port_scan).map(([port, status]) => (
                                        <div key={port} className={`port-item ${status === 'OPEN' ? 'open' : ''}`}>
                                            <div style={{ fontSize: '0.6rem', color: 'var(--text-dim)' }}>PORT</div>
                                            {port}
                                        </div>
                                    )) : 'No scan available'}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Risk Score Card */}
                    <div className="card risk-score-card animate-in" style={{ animationDelay: '0.4s', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <div className="label">Security Risk Score</div>
                        <div style={{ position: 'relative', width: '200px', height: '200px', margin: '1rem auto' }}>
                            <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
                                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                                <circle
                                    cx="50" cy="50" r="45"
                                    fill="none"
                                    stroke="url(#grad)"
                                    strokeWidth="8"
                                    strokeDasharray={`${data.risk_score * 2.82} 282`}
                                    strokeLinecap="round"
                                />
                                <defs>
                                    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#4facfe" />
                                        <stop offset="100%" stopColor="#00f2fe" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(0deg)' }}>
                                <div style={{ fontSize: '3rem', fontWeight: 900 }}>{data.risk_score}</div>
                                <div className="label" style={{ fontSize: '0.6rem' }}>POINTS</div>
                            </div>
                        </div>
                        <div className="label">High Reliability Indicator</div>
                    </div>

                    {/* Header Deep Dive */}
                    <div className="card animate-in" style={{ gridColumn: 'span 12', animationDelay: '0.5s' }}>
                        <div className="label">HTTP Security Header Inventory</div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1rem' }}>
                            {Object.entries(data.security_headers).map(([header, info]) => (
                                <div key={header} style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{header}</span>
                                        {info.present ? <CheckCircle size={14} color="var(--success)" /> : <AlertTriangle size={14} color="var(--danger)" />}
                                    </div>
                                    <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>{info.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            ) : (
                /* Empty State */
                <div className="card animate-in" style={{ textAlign: 'center', padding: '4rem', marginTop: '2rem' }}>
                    <Globe size={64} style={{ color: 'var(--text-dim)', marginBottom: '1.5rem', opacity: 0.5 }} />
                    <h2>Ready for Security Audit</h2>
                    <p className="label" style={{ marginTop: '1rem' }}>Enter a domain above to begin real-time analysis.</p>
                    <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginTop: '3rem' }}>
                        <div className="label">✔ Port Scanning</div>
                        <div className="label">✔ SSL Chain Verification</div>
                        <div className="label">✔ Security Header Audit</div>
                        <div className="label">✔ AI Failure Analysis</div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <footer style={{ marginTop: '4rem', padding: '2rem', borderTop: '1px solid var(--border)', textAlign: 'center', opacity: 0.6 }}>
                <p className="label">&copy; 2026 Live Monitoring & Security Observability Engine </p>
                <p className="label" style={{ fontSize: '0.7rem' }}>Designed for SOC Teams and Infrastructure Reliability Engineers</p>
            </footer>
        </div>
    );
};

export default App;
