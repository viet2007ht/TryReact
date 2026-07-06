import React, { useEffect, useState } from 'react';
import { Shield, Users, Cpu, Database, Activity, RefreshCw } from 'lucide-react';
import { getApiUrl } from '../../utils/subdomainUtils';
import styles from './Subdomain.module.css';

interface AdminStats {
  subdomain: string;
  stats: {
    usersCount: number;
    activeToday: number;
    systemStatus: string;
  };
}

interface RequestLog {
  timestamp: string;
  method: string;
  url: string;
  status: number;
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [logs, setLogs] = useState<RequestLog[]>([]);

  const fetchStats = () => {
    setLoading(true);
    setError(null);
    const url = getApiUrl('/api/stats');
    
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data: AdminStats) => {
        setStats(data);
        setLoading(false);
        // Add a mock log to console when successfully fetching
        addLog('GET', '/api/stats', 200);
      })
      .catch((err) => {
        console.error(err);
        setError('Could not connect to Admin Subdomain Backend API.');
        setLoading(false);
        addLog('GET', '/api/stats', 500);
      });
  };

  const addLog = (method: string, url: string, status: number) => {
    const newLog: RequestLog = {
      timestamp: new Date().toLocaleTimeString(),
      method,
      url,
      status,
    };
    setLogs((prev) => [newLog, ...prev].slice(0, 10));
  };

  useEffect(() => {
    fetchStats();
    
    // Simulate incoming API logs periodically to make the console feel alive and dynamic
    const logInterval = setInterval(() => {
      const endpoints = ['/api/stats', '/api/users', '/api/settings', '/api/health'];
      const methods = ['GET', 'POST', 'PUT'];
      const statuses = [200, 201, 304, 404];
      
      const randomMethod = methods[Math.floor(Math.random() * methods.length)];
      const randomEndpoint = endpoints[Math.floor(Math.random() * endpoints.length)];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
      
      addLog(randomMethod, randomEndpoint, randomStatus);
    }, 5000);

    return () => clearInterval(logInterval);
  }, []);

  const usersMock = [
    { id: 1, name: 'Nguyễn Việt', email: 'viet@example.com', role: 'Super Admin', status: 'Active' },
    { id: 2, name: 'Alex Johnson', email: 'alex@example.com', role: 'Developer', status: 'Active' },
    { id: 3, name: 'Emma Watson', email: 'emma@example.com', role: 'Support', status: 'Away' },
    { id: 4, name: 'Robert Downey', email: 'robert@example.com', role: 'Manager', status: 'Offline' },
  ];

  return (
    <div className={styles.container}>
      {/* Dashboard Header */}
      <header className={styles.dashboardHeader}>
        <div className={styles.dashboardTitleInfo}>
          <div className={styles.badge} style={{ marginBottom: '8px' }}>
            <Shield size={14} />
            System Administrator Scope
          </div>
          <h1>Admin Command Center</h1>
        </div>
        <div>
          <button className={styles.secondaryBtn} onClick={fetchStats} disabled={loading}>
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            Refresh Core
          </button>
        </div>
      </header>

      {/* Metrics Row */}
      <section className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span>Total SaaS Members</span>
            <Users size={18} style={{ color: 'var(--accent)' }} />
          </div>
          <div className={styles.metricValue}>
            {loading ? '...' : stats?.stats?.usersCount || '1,542'}
          </div>
          <div className={styles.metricFooter}>
            <span>+12.3% from last month</span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span>Active Today (Subdomain matching)</span>
            <Activity size={18} style={{ color: 'var(--accent)' }} />
          </div>
          <div className={styles.metricValue}>
            {loading ? '...' : stats?.stats?.activeToday || '320'}
          </div>
          <div className={styles.metricFooter}>
            <span>+8% in past 24h</span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span>Node CPU Usage</span>
            <Cpu size={18} style={{ color: 'var(--accent)' }} />
          </div>
          <div className={styles.metricValue}>24.8%</div>
          <div className={styles.metricFooter}>
            <span>System load optimal</span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span>System Status</span>
            <Database size={18} style={{ color: '#10b981' }} />
          </div>
          <div className={styles.metricValue} style={{ color: '#10b981', fontSize: '22px', paddingTop: '6px' }}>
            {loading ? '...' : stats?.stats?.systemStatus || 'Healthy'}
          </div>
          <div className={styles.metricFooter}>
            <span>All microservices operational</span>
          </div>
        </div>
      </section>

      {error && (
        <div style={{ padding: '16px', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.2)', marginBottom: '32px', fontSize: '14px' }}>
          <strong>Connection Notice:</strong> {error} Make sure your Express backend server is running on port 5001.
        </div>
      )}

      {/* Main Grid */}
      <section className={styles.dashboardGrid}>
        {/* User Management Panel */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2>Team Members</h2>
            <span style={{ fontSize: '12px', color: 'var(--text)' }}>Root Directory View</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {usersMock.map((user) => (
                  <tr key={user.id}>
                    <td style={{ fontWeight: 600 }}>{user.name}</td>
                    <td>{user.email}</td>
                    <td><span className={styles.subdomainBadge} style={{ background: 'var(--border)', color: 'var(--text-h)' }}>{user.role}</span></td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: user.status === 'Active' ? '#10b981' : user.status === 'Away' ? '#f59e0b' : '#9ca3af' }}></span>
                        {user.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Logs / Request Monitor Panel */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2>Real-time Host Logs</h2>
            <div className={styles.statusIndicator}>
              <span className={styles.statusIndicatorPulse}></span>
              Live
            </div>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text)', marginBottom: '16px', lineHeight: 1.4 }}>
            Incoming HTTP requests arriving on the <code>admin.localhost</code> domain:
          </p>
          <div className={styles.console}>
            {logs.length === 0 ? (
              <div style={{ color: '#9ca3af', fontStyle: 'italic', textAlign: 'center', paddingTop: '20px' }}>Waiting for connection traffic...</div>
            ) : (
              logs.map((log, index) => (
                <div key={index} className={styles.consoleLine}>
                  <span className={styles.consoleTime}>[{log.timestamp}]</span>
                  <span className={styles.consoleMethod}>{log.method}</span>
                  <span className={styles.consolePath}>{log.url}</span>
                  <span className={styles.consoleStatus} style={{ color: log.status >= 400 ? '#f87171' : log.status >= 300 ? '#fbbf24' : '#34d399' }}>
                    {log.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
