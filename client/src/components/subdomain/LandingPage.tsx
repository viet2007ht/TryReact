import React, { useState } from 'react';
import { Globe, Server, Shield, ArrowRight, Activity, Terminal } from 'lucide-react';
import styles from './Subdomain.module.css';

const LandingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'admin' | 'app' | 'main'>('main');

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.badge}>
          <Globe size={14} />
          Multi-Tenant Subdomain System Active
        </div>
        <h1 className={styles.heroTitle}>
          One Codebase.<br />Multiple Subdomains.
        </h1>
        <p className={styles.heroDesc}>
          Scale your SaaS application effortlessly by serving distinct modules, components, and backend API endpoints based on the request's hostname.
        </p>
        <div className={styles.btnGroup}>
          <button 
            className={styles.primaryBtn}
            onClick={() => {
              // Scroll to interactive section
              document.getElementById('explore-demo')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore Interactive Demo
            <ArrowRight size={18} />
          </button>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.secondaryBtn}
          >
            View Architecture Docs
          </a>
        </div>
      </section>

      {/* Interactive Architecture Sandbox */}
      <section id="explore-demo" className={styles.diagramSection}>
        <h2 className={styles.diagramTitle}>How the Tenant Routing Works</h2>
        <p className={styles.diagramDesc}>
          Click the nodes below to see how request headers trigger subdomain routing on both the client (SPA) and server (Express vhost middleware).
        </p>

        <div className={styles.diagramContainer}>
          {/* Node 1: Request Host */}
          <div 
            className={`${styles.diagramNode} ${activeTab === 'main' ? styles.active : ''}`}
            onClick={() => setActiveTab('main')}
            style={{ cursor: 'pointer' }}
          >
            <div className={styles.iconWrapper}>
              <Globe size={24} />
            </div>
            <h4>Client Hostname</h4>
            <code style={{ fontSize: '12px' }}>
              {activeTab === 'admin' ? 'admin.localhost:5173' : activeTab === 'app' ? 'app.localhost:5173' : 'localhost:5173'}
            </code>
          </div>

          <div className={styles.diagramArrow}>
            <ArrowRight size={24} />
          </div>

          {/* Node 2: Server Routing */}
          <div 
            className={`${styles.diagramNode} ${activeTab === 'admin' ? styles.active : activeTab === 'app' ? styles.active : ''}`}
            onClick={() => setActiveTab(activeTab === 'admin' ? 'app' : activeTab === 'app' ? 'main' : 'admin')}
            style={{ cursor: 'pointer' }}
          >
            <div className={styles.iconWrapper} style={{ backgroundColor: 'rgba(170, 59, 255, 0.15)' }}>
              <Server size={24} />
            </div>
            <h4>Server Router (vhost)</h4>
            <code style={{ fontSize: '12px' }}>
              {activeTab === 'admin' ? 'adminRouter' : activeTab === 'app' ? 'appRouter' : 'mainRouter'}
            </code>
          </div>

          <div className={styles.diagramArrow}>
            <ArrowRight size={24} />
          </div>

          {/* Node 3: Resulting Experience */}
          <div className={`${styles.diagramNode} ${styles.active}`}>
            <div className={styles.iconWrapper} style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
              <Activity size={24} style={{ color: '#10b981' }} />
            </div>
            <h4>Loaded Module</h4>
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#10b981' }}>
              {activeTab === 'admin' ? 'Admin Dashboard' : activeTab === 'app' ? 'App Workspace' : 'Main Landing Page'}
            </span>
          </div>
        </div>

        {/* Tab-specific info code/details */}
        <div style={{ marginTop: '32px', padding: '20px', backgroundColor: 'var(--bg)', borderRadius: '12px', border: '1px solid var(--border)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '16px', color: 'var(--text-h)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Terminal size={16} />
            Routing Details & Config
          </h4>
          {activeTab === 'admin' && (
            <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.5 }}>
              The server identifies the <code>Host: admin.localhost:5001</code> header (or <code>X-Forwarded-Host</code>). The express <code>vhost</code> middleware catches this and maps it directly to the backend <code>adminRouter</code>. The client reads <code>window.location.hostname</code>, extracts the <code>"admin"</code> subdomain, and mounts the <code>AdminDashboard</code> component.
            </p>
          )}
          {activeTab === 'app' && (
            <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.5 }}>
              Requests originating from <code>app.localhost:5173</code> query the backend at <code>app.localhost:5001</code>. The backend maps this to <code>appRouter</code>, returning user profile data. The React client displays a personalized workspaces panel.
            </p>
          )}
          {activeTab === 'main' && (
            <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.5 }}>
              The default path. Serving the main landing page. No subdomains are present. All standard API endpoints are relative or route through the fallback <code>mainRouter</code>. Use the floating subdomain selector in the bottom right corner to simulate and navigate to other subdomains!
            </p>
          )}
        </div>
      </section>

      {/* Feature Grid */}
      <div className={styles.featuresGrid}>
        <div className={styles.featureCard}>
          <div className={styles.iconWrapper}>
            <Shield size={22} />
          </div>
          <h3>Secure Sandbox Isolation</h3>
          <p>Each subdomain acts as its own security environment. Easily configure individual cookie domains and security scopes for your tenants.</p>
        </div>

        <div className={styles.featureCard}>
          <div className={styles.iconWrapper}>
            <Server size={22} />
          </div>
          <h3>Custom vhost Middleware</h3>
          <p>Proxy-ready Express integration that honors <code>X-Forwarded-Host</code>, perfect for hosting behind Cloudflare, Netlify, or AWS Load Balancers.</p>
        </div>

        <div className={styles.featureCard}>
          <div className={styles.iconWrapper}>
            <Globe size={22} />
          </div>
          <h3>Dynamic Endpoint Matching</h3>
          <p>No hardcoded domains. The React frontend adapts to the current URL structure dynamically, making deployment across staging and prod a breeze.</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
