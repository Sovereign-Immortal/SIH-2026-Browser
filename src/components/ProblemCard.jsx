import React from 'react';
import { Calendar, Users, ArrowRight } from 'lucide-react';

const Highlight = ({ text = '', search = '' }) => {
  if (!search.trim()) return <span>{text}</span>;
  
  const regex = new RegExp(`(${search.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  
  return (
    <span>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <mark key={i} className="highlight">{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
};

const ProblemCard = ({ statement, searchQuery, onClick }) => {
  const isSoftware = statement.category?.toLowerCase() === 'software';
  const categoryBadgeClass = isSoftware ? 'badge-purple' : 'badge-saffron';
  
  // Truncate description helper
  const getTruncatedDesc = (desc, length = 150) => {
    if (!desc) return '';
    if (desc.length <= length) return desc;
    return desc.substring(0, length) + '...';
  };

  // Determine a color class based on theme name to make them look pastel and varied
  const getThemeBadgeClass = (theme) => {
    const t = theme?.toLowerCase() || '';
    if (t.includes('smart') || t.includes('automation')) return 'badge-blue';
    if (t.includes('disaster') || t.includes('rescue')) return 'badge-pink';
    if (t.includes('space') || t.includes('tech')) return 'badge-purple';
    if (t.includes('agriculture') || t.includes('food')) return 'badge-green';
    if (t.includes('security') || t.includes('blockchain') || t.includes('cyber')) return 'badge-saffron';
    return 'badge-white';
  };

  return (
    <div 
      className="animate-fade-in"
      style={styles.card}
      onClick={onClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        e.currentTarget.style.borderColor = 'rgba(0,0,0,0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
        e.currentTarget.style.borderColor = 'var(--border-light)';
      }}
    >
      {/* Top row: ID and Category */}
      <div style={styles.topRow}>
        <span style={styles.psNumber}>
          <Highlight text={statement["ps number"] || `SIH${statement["problem statement id"]}`} search={searchQuery} />
        </span>
        <span className={`badge ${categoryBadgeClass}`} style={styles.badgeText}>
          {statement.category}
        </span>
      </div>

      {/* Title */}
      <h4 style={styles.title}>
        <Highlight text={statement["problem statement title"]} search={searchQuery} />
      </h4>

      {/* Organization */}
      <div style={styles.orgGroup}>
        <span style={styles.orgLabel}>Organization:</span>
        <span style={styles.orgValue}>
          <Highlight text={statement.organization} search={searchQuery} />
        </span>
      </div>

      {/* Truncated Description */}
      <p style={styles.description}>
        <Highlight text={getTruncatedDesc(statement.description)} search={searchQuery} />
      </p>

      {/* Badges/Tags */}
      <div style={styles.tagWrapper}>
        {statement.theme && (
          <span className={`badge ${getThemeBadgeClass(statement.theme)}`} style={styles.themeTag}>
            {statement.theme}
          </span>
        )}
      </div>

      {/* Footer Info */}
      <div style={styles.footer}>
        <div style={styles.metaInfo}>
          <div style={styles.metaItem}>
            <Users size={14} style={styles.metaIcon} />
            <span>{statement["submitted idea(s) count"] || '0/500'}</span>
          </div>
          <div style={styles.metaItem}>
            <Calendar size={14} style={styles.metaIcon} />
            <span>{statement["deadline for idea submission"] || '20 Sep 2026'}</span>
          </div>
        </div>
        <button style={styles.actionBtn}>
          Details
          <ArrowRight size={14} style={styles.arrow} />
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--border-light)',
    borderRadius: 'var(--radius-md)',
    padding: '20px',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer',
    transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease',
    minHeight: '260px',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
  },
  psNumber: {
    fontSize: '13px',
    fontWeight: '700',
    color: 'var(--text-muted)',
    letterSpacing: '0.5px',
  },
  badgeText: {
    fontSize: '10px',
    padding: '3px 8px',
  },
  title: {
    fontSize: '16px',
    fontWeight: '700',
    lineHeight: '1.4',
    color: 'var(--text-primary)',
    marginBottom: '8px',
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    height: '44px',
  },
  orgGroup: {
    fontSize: '12px',
    marginBottom: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  orgLabel: {
    fontWeight: '500',
    color: 'var(--text-muted)',
  },
  orgValue: {
    fontWeight: '600',
    color: 'var(--text-secondary)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  description: {
    fontSize: '13px',
    lineHeight: '1.5',
    color: 'var(--text-secondary)',
    marginBottom: '16px',
    flex: 1,
  },
  tagWrapper: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginBottom: '16px',
  },
  themeTag: {
    fontSize: '10px',
    textTransform: 'none',
    letterSpacing: '0',
    padding: '3px 10px',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid var(--border-light)',
    paddingTop: '12px',
    marginTop: 'auto',
  },
  metaInfo: {
    display: 'flex',
    gap: '12px',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '11px',
    color: 'var(--text-muted)',
    fontWeight: '500',
  },
  metaIcon: {
    opacity: 0.7,
  },
  actionBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--saffron-pastel-text)',
    fontSize: '13px',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    cursor: 'pointer',
    padding: '2px 0',
  },
  arrow: {
    transition: 'transform 0.2s',
  }
};

export default ProblemCard;
