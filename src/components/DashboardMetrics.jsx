import React from 'react';
import { Layers, Monitor, Cpu, HelpCircle, Building } from 'lucide-react';

const DashboardMetrics = ({ stats }) => {
  const metrics = [
    {
      title: 'Total Statements',
      value: stats.total,
      icon: <Layers size={24} />,
      class: 'badge-blue',
      description: 'Total listed problems'
    },
    {
      title: 'Software Category',
      value: stats.software,
      icon: <Monitor size={24} />,
      class: 'badge-purple',
      description: `${Math.round((stats.software / (stats.total || 1)) * 100)}% of total`
    },
    {
      title: 'Hardware Category',
      value: stats.hardware,
      icon: <Cpu size={24} />,
      class: 'badge-saffron',
      description: `${Math.round((stats.hardware / (stats.total || 1)) * 100)}% of total`
    },
    {
      title: 'Unique Themes',
      value: stats.themes,
      icon: <HelpCircle size={24} />,
      class: 'badge-green',
      description: 'Across various domains'
    },
    {
      title: 'Organizations/Ministries',
      value: stats.organizations,
      icon: <Building size={24} />,
      class: 'badge-pink',
      description: 'Government departments'
    }
  ];

  return (
    <div className="metrics-container" style={styles.container}>
      {metrics.map((m, idx) => (
        <div key={idx} className={`animate-fade-in ${m.class} metric-card`} style={styles.card}>
          <div style={styles.header}>
            <span className="metric-title" style={styles.title}>{m.title}</span>
            <div style={styles.iconWrapper}>{m.icon}</div>
          </div>
          <div className="metric-value" style={styles.value}>{m.value}</div>
          <div style={styles.desc}>{m.description}</div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '24px',
    width: '100%',
  },
  card: {
    borderRadius: 'var(--radius-md)',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxShadow: 'var(--shadow-sm)',
    border: '1px solid rgba(0, 0, 0, 0.05)',
    minHeight: '120px',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    cursor: 'default',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '8px',
  },
  title: {
    fontSize: '14px',
    fontWeight: '600',
    opacity: 0.85,
  },
  iconWrapper: {
    opacity: 0.8,
  },
  value: {
    fontSize: '32px',
    fontWeight: '800',
    marginTop: '8px',
    lineHeight: '1.2',
  },
  desc: {
    fontSize: '11px',
    opacity: 0.7,
    marginTop: '4px',
    fontWeight: '500',
  }
};

export default DashboardMetrics;
