import React, { useEffect, useState } from 'react';
import { Layers, User, Briefcase, FileText, Bell, CheckSquare } from 'lucide-react';
import { getApiUrl } from '../../utils/subdomainUtils';
import styles from './Subdomain.module.css';

interface AppProfile {
  subdomain: string;
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
}

const AppDashboard: React.FC = () => {
  const [profile, setProfile] = useState<AppProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const url = getApiUrl('/api/profile');
    
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data: AppProfile) => {
        setProfile(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Could not connect to App Subdomain Backend API.');
        setLoading(false);
      });
  }, []);

  const projectsMock = [
    { id: 1, name: 'Brand Rebranding Design', progress: 85, dueDate: 'July 15', status: 'In Review' },
    { id: 2, name: 'Marketing Campaign Q3', progress: 40, dueDate: 'August 1', status: 'In Progress' },
    { id: 3, name: 'React Subdomain Integration', progress: 100, dueDate: 'Today', status: 'Completed' },
  ];

  return (
    <div className={styles.container}>
      {/* Dashboard Header */}
      <header className={styles.dashboardHeader}>
        <div className={styles.dashboardTitleInfo}>
          <div className={styles.badge} style={{ marginBottom: '8px' }}>
            <Layers size={14} />
            User Workspace Tenant
          </div>
          <h1>
            Welcome back, {loading ? 'Member' : profile?.user?.name || 'User'}!
          </h1>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div className={styles.statusIndicator}>
            <span className={styles.statusIndicatorPulse}></span>
            Online
          </div>
        </div>
      </header>

      {/* Metrics Grid */}
      <section className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span>Active Projects</span>
            <Briefcase size={18} style={{ color: 'var(--accent)' }} />
          </div>
          <div className={styles.metricValue}>3</div>
          <div className={styles.metricFooter}>
            <span>1 completed, 2 in progress</span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span>Documents Saved</span>
            <FileText size={18} style={{ color: 'var(--accent)' }} />
          </div>
          <div className={styles.metricValue}>42</div>
          <div className={styles.metricFooter}>
            <span>Storage size: 12.8 MB</span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span>Unread Alerts</span>
            <Bell size={18} style={{ color: 'var(--accent)' }} />
          </div>
          <div className={styles.metricValue}>2</div>
          <div className={styles.metricFooter}>
            <span>Check alert center below</span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span>Account Status</span>
            <User size={18} style={{ color: '#10b981' }} />
          </div>
          <div className={styles.metricValue} style={{ color: '#10b981', fontSize: '22px', paddingTop: '6px' }}>
            {loading ? '...' : profile?.user?.role || 'Premium'}
          </div>
          <div className={styles.metricFooter}>
            <span>Billed annually</span>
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
        {/* Workspace panel */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2>Active Projects</h2>
            <span style={{ fontSize: '12px', color: 'var(--text)' }}>Shared Workspaces</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {projectsMock.map((project) => (
              <div 
                key={project.id} 
                style={{ 
                  padding: '20px', 
                  border: '1px solid var(--border)', 
                  borderRadius: '10px',
                  background: 'var(--code-bg)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: 'var(--text-h)' }}>{project.name}</h3>
                  <span 
                    style={{ 
                      fontSize: '12px', 
                      fontWeight: 600, 
                      padding: '4px 8px', 
                      borderRadius: '4px',
                      color: project.status === 'Completed' ? '#10b981' : project.status === 'In Progress' ? '#3b82f6' : '#f59e0b',
                      background: project.status === 'Completed' ? 'rgba(16, 185, 129, 0.1)' : project.status === 'In Progress' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(245, 158, 11, 0.1)'
                    }}
                  >
                    {project.status}
                  </span>
                </div>
                
                {/* Progress bar */}
                <div style={{ width: '100%', height: '6px', background: 'var(--border)', borderRadius: '3px', position: 'relative', overflow: 'hidden', marginBottom: '8px' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: `${project.progress}%`, background: 'var(--accent)' }}></div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text)' }}>
                  <span>Progress: {project.progress}%</span>
                  <span>Due Date: {project.dueDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Card & Notifications panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* Profile Card */}
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h2>Tenant Details</h2>
            </div>
            {loading ? (
              <p style={{ color: 'var(--text)' }}>Fetching details...</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--accent-bg)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
                    <User size={28} />
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: 'var(--text-h)' }}>{profile?.user?.name}</h4>
                    <span style={{ fontSize: '12px', color: 'var(--text)' }}>{profile?.user?.email}</span>
                  </div>
                </div>
                
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text)' }}>Subdomain:</span>
                    <span style={{ fontFamily: 'var(--mono)', fontWeight: 600 }}>{profile?.subdomain}.localhost</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text)' }}>Access Level:</span>
                    <span style={{ fontWeight: 600, color: 'var(--accent)' }}>{profile?.user?.role} Account</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text)' }}>ID:</span>
                    <span style={{ fontFamily: 'var(--mono)' }}>usr_{profile?.user?.id}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Action Tasks Panel */}
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h2>Workspace Checklist</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14px', color: 'var(--text-h)' }}>
                <CheckSquare size={16} style={{ color: 'var(--accent)', marginTop: '3px' }} />
                <span>Configure Netlify wildcard DNS records</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14px', color: 'var(--text-h)' }}>
                <CheckSquare size={16} style={{ color: 'var(--accent)', marginTop: '3px' }} />
                <span>Implement Express dynamic CORS origins</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14px', color: 'var(--text-h)' }}>
                <CheckSquare size={16} style={{ color: 'var(--accent)', marginTop: '3px' }} />
                <span>Validate subdomains in Safari and Chrome</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AppDashboard;
