import React, { useState, useEffect } from 'react';
import { Globe, X, ChevronUp, Layers, Shield, ExternalLink } from 'lucide-react';
import { getSubdomain } from '../../utils/subdomainUtils';
import styles from './Subdomain.module.css';

const SubdomainSelector: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [currentSub, setCurrentSub] = useState<string | null>(null);
  const [port, setPort] = useState('5173');

  useEffect(() => {
    setCurrentSub(getSubdomain());
    if (window.location.port) {
      setPort(window.location.port);
    }
  }, []);

  // Determine current domain name (localhost or custom domains)
  const getBaseDomainUrl = (sub: string | null) => {
    const hostname = window.location.hostname;
    const protocol = window.location.protocol;
    const portSuffix = port ? `:${port}` : '';
    
    let base = 'localhost';
    if (!hostname.endsWith('localhost') && !hostname.endsWith('127.0.0.1')) {
      // Production or custom domain setup
      const parts = hostname.split('.');
      if (parts.length > 2) {
        base = parts.slice(-2).join('.');
      } else {
        base = hostname;
      }
    }
    
    if (sub) {
      return `${protocol}//${sub}.${base}${portSuffix}`;
    }
    return `${protocol}//${base}${portSuffix}`;
  };

  if (!isOpen) {
    return (
      <button 
        className={styles.minimizedSelector} 
        onClick={() => setIsOpen(true)}
        title="Open Subdomain Simulator"
        aria-label="Open Subdomain Simulator"
      >
        <Globe size={20} />
      </button>
    );
  }

  return (
    <div className={styles.selectorContainer}>
      <div className={styles.selectorHeader}>
        <h4>
          <Globe size={16} style={{ color: 'var(--accent)' }} />
          Subdomain Tenant Switcher
        </h4>
        <button className={styles.closeBtn} onClick={() => setIsOpen(false)} aria-label="Minimize">
          <X size={16} />
        </button>
      </div>

      <p className={styles.selectorInfo}>
        Modern browsers automatically route <code>*.localhost</code> subdomains locally. Click below to switch tenant contexts:
      </p>

      <div className={styles.selectorLinks}>
        {/* Main Site Link */}
        <a 
          href={getBaseDomainUrl(null)} 
          className={`${styles.selectorLink} ${currentSub === null ? styles.active : ''}`}
        >
          <span className={styles.linkName}>
            <Globe size={14} />
            Landing Page
          </span>
          <span style={{ fontSize: '11px', color: 'var(--text)' }}>
            localhost:{port}
          </span>
        </a>

        {/* Admin Subdomain Link */}
        <a 
          href={getBaseDomainUrl('admin')} 
          className={`${styles.selectorLink} ${currentSub === 'admin' ? styles.active : ''}`}
        >
          <span className={styles.linkName}>
            <Shield size={14} style={{ color: currentSub === 'admin' ? '#fff' : 'var(--accent)' }} />
            Admin Panel
          </span>
          <span className={styles.subdomainBadge}>admin</span>
        </a>

        {/* App Subdomain Link */}
        <a 
          href={getBaseDomainUrl('app')} 
          className={`${styles.selectorLink} ${currentSub === 'app' ? styles.active : ''}`}
        >
          <span className={styles.linkName}>
            <Layers size={14} style={{ color: currentSub === 'app' ? '#fff' : 'var(--accent)' }} />
            App Workspace
          </span>
          <span className={styles.subdomainBadge} style={{ background: '#10b981' }}>app</span>
        </a>
      </div>

      <div style={{ marginTop: '14px', paddingTop: '10px', borderTop: '1px solid var(--border)', fontSize: '11px', color: 'var(--text)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>Current Domain:</span>
        <strong style={{ color: 'var(--text-h)' }}>
          {currentSub ? `${currentSub}.localhost` : 'localhost'}
        </strong>
      </div>
    </div>
  );
};

export default SubdomainSelector;
