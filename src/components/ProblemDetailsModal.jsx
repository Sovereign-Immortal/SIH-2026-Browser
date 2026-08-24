import React, { useEffect } from 'react';
import { X, Calendar, Users, Building, Tag, Award, Info, Copy, Check, Video, Database } from 'lucide-react';

const ProblemDetailsModal = ({ statement, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!statement) return null;

  const isSoftware = statement.category?.toLowerCase() === 'software';
  const categoryBadgeClass = isSoftware ? 'badge-purple' : 'badge-saffron';

  const copyToClipboard = () => {
    const textToCopy = `Problem ID: ${statement["ps number"] || statement["problem statement id"]}
Title: ${statement["problem statement title"]}
Category: ${statement.category}
Theme: ${statement.theme}
Organization: ${statement.organization}
Description:
${statement.description}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper to format descriptions that have "Background:", "Description:", etc.
  const renderFormattedDescription = (text) => {
    if (!text) return null;
    return text.split('\n').map((para, i) => {
      if (!para.trim()) return null;
      
      // Highlight section headings if they exist
      const isHeader = para.startsWith('Background:') || 
                       para.startsWith('Description:') || 
                       para.startsWith('Expected Solution:') ||
                       para.startsWith('Detailed Description:') ||
                       para.startsWith('Expected Outcomes') ||
                       para.startsWith('Objective:');
      
      return (
        <p key={i} style={{
          ...styles.descParagraph,
          fontWeight: isHeader ? '700' : '400',
          color: isHeader ? 'var(--text-primary)' : 'var(--text-secondary)',
          marginTop: isHeader ? '16px' : '8px',
          fontSize: isHeader ? '15px' : '14px',
          borderLeft: isHeader ? '3px solid var(--saffron-pastel-border)' : 'none',
          paddingLeft: isHeader ? '8px' : '0',
        }}>
          {para}
        </p>
      );
    });
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div 
        className="animate-scale-in modal-content-responsive"
        style={styles.modalContent} 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.titleArea}>
            <div style={styles.idRow}>
              <span style={styles.psNumber}>
                {statement["ps number"] || `SIH${statement["problem statement id"]}`}
              </span>
              <div style={styles.badgeRow}>
                <span className={`badge ${categoryBadgeClass}`}>
                  {statement.category}
                </span>
                {statement.theme && (
                  <span className="badge badge-blue">
                    {statement.theme}
                  </span>
                )}
              </div>
            </div>
            <h2 style={styles.title}>{statement["problem statement title"]}</h2>
          </div>
          <button className="close-button-hover" style={styles.closeButton} onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="modal-body-responsive" style={styles.body}>
          {/* Metadata Grid */}
          <div className="modal-meta-grid" style={styles.metaGrid}>
            <div style={styles.metaCard} className="badge-white">
              <Building size={18} style={styles.metaIcon} />
              <div>
                <div style={styles.metaLabel}>Organization</div>
                <div style={styles.metaVal}>{statement.organization}</div>
                {statement.department && statement.department !== statement.organization && (
                  <div style={styles.metaSubVal}>Dept: {statement.department}</div>
                )}
              </div>
            </div>

            <div style={styles.metaCard} className="badge-white">
              <Users size={18} style={styles.metaIcon} />
              <div>
                <div style={styles.metaLabel}>Submissions</div>
                <div style={styles.metaVal}>{statement["submitted idea(s) count"] || '0/500'}</div>
                <div style={styles.metaSubVal}>Idea limit reached: No</div>
              </div>
            </div>

            <div style={styles.metaCard} className="badge-white">
              <Calendar size={18} style={styles.metaIcon} />
              <div>
                <div style={styles.metaLabel}>Submission Deadline</div>
                <div style={styles.metaVal}>{statement["deadline for idea submission"] || '20 September 2026'}</div>
                <div style={styles.metaSubVal}>Time remaining: Open</div>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div style={styles.section}>
            <h3 style={styles.sectionHeading}>
              <Info size={16} style={{ marginRight: '6px' }} />
              Detailed Problem Description
            </h3>
            <div style={styles.descContainer}>
              {renderFormattedDescription(statement.description)}
            </div>
          </div>

          {/* Additional Info / Resources */}
          <div className="modal-resource-row" style={styles.resourcesRow}>
            {/* YouTube Link */}
            <div style={styles.resourceItem}>
              <div style={styles.resourceTitle}>
                <Video size={16} style={{ color: '#EF4444' }} />
                <span>Video Tutorial / Presentation</span>
              </div>
              {statement["youtube link"] ? (
                <a 
                  href={statement["youtube link"]} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={styles.resourceLinkActive}
                >
                  Watch Video Explanation
                </a>
              ) : (
                <span style={styles.resourceLinkInactive}>No video available for this statement</span>
              )}
            </div>

            {/* Dataset Link */}
            <div style={styles.resourceItem}>
              <div style={styles.resourceTitle}>
                <Database size={16} style={{ color: 'var(--blue-pastel-text)' }} />
                <span>Resource / Dataset Link</span>
              </div>
              {statement["dataset link"] ? (
                <a 
                  href={statement["dataset link"]} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={styles.resourceLinkActive}
                >
                  Access Reference Dataset
                </a>
              ) : (
                <span style={styles.resourceLinkInactive}>No reference dataset provided</span>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div style={styles.footer}>
          <button className="copy-btn-hover" style={styles.copyBtn} onClick={copyToClipboard}>
            {copied ? <Check size={16} style={{ color: '#10B981' }} /> : <Copy size={16} />}
            {copied ? 'Copied to Clipboard!' : 'Copy Problem Details'}
          </button>
          <button className="close-btn-hover" style={styles.closeBtn} onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '20px',
  },
  modalContent: {
    backgroundColor: 'var(--bg-secondary)',
    borderRadius: 'var(--radius-lg)',
    width: '100%',
    maxWidth: '800px',
    maxHeight: '90vh',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: 'var(--shadow-lg)',
    border: '1px solid var(--border-light)',
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '24px',
    borderBottom: '1px solid var(--border-light)',
  },
  titleArea: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    width: '90%',
  },
  idRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  psNumber: {
    fontSize: '14px',
    fontWeight: '800',
    color: 'var(--text-muted)',
    letterSpacing: '1px',
  },
  badgeRow: {
    display: 'flex',
    gap: '6px',
  },
  title: {
    fontSize: '20px',
    fontWeight: '800',
    color: 'var(--text-primary)',
    lineHeight: '1.4',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    padding: '4px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.2s',
  },
  body: {
    padding: '24px',
    overflowY: 'auto',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  metaGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '12px',
  },
  metaCard: {
    padding: '16px',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    border: '1px solid var(--border-light)',
    boxShadow: 'var(--shadow-sm)',
  },
  metaIcon: {
    color: 'var(--text-secondary)',
    flexShrink: 0,
  },
  metaLabel: {
    fontSize: '11px',
    fontWeight: '600',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
  },
  metaVal: {
    fontSize: '14px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginTop: '2px',
  },
  metaSubVal: {
    fontSize: '11px',
    color: 'var(--text-muted)',
    marginTop: '2px',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  sectionHeading: {
    fontSize: '15px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    borderBottom: '1.5px solid var(--border-light)',
    paddingBottom: '6px',
  },
  descContainer: {
    backgroundColor: '#F8FAFC',
    padding: '16px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-light)',
    maxHeight: '350px',
    overflowY: 'auto',
  },
  descParagraph: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: 'var(--text-secondary)',
    marginBottom: '12px',
  },
  resourcesRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '16px',
  },
  resourceItem: {
    padding: '16px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-light)',
    backgroundColor: 'var(--bg-primary)',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  resourceTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13px',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  resourceLinkActive: {
    fontSize: '13px',
    color: 'var(--blue-pastel-text)',
    textDecoration: 'underline',
    fontWeight: '600',
    cursor: 'pointer',
  },
  resourceLinkInactive: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    fontStyle: 'italic',
  },
  footer: {
    padding: '16px 24px',
    borderTop: '1px solid var(--border-light)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  copyBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 16px',
    backgroundColor: '#FFFFFF',
    border: '1px solid var(--border-medium)',
    borderRadius: 'var(--radius-md)',
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  closeBtn: {
    padding: '10px 20px',
    backgroundColor: 'var(--saffron-pastel-bg)',
    color: 'var(--saffron-pastel-text)',
    border: '1px solid var(--saffron-pastel-border)',
    borderRadius: 'var(--radius-md)',
    fontSize: '13px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.2s',
  }
};

export default ProblemDetailsModal;
