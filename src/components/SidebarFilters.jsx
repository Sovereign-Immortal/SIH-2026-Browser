import React, { useState } from 'react';
import { Filter, RefreshCw, ChevronDown, Check, Search } from 'lucide-react';

const SidebarFilters = ({
  selectedCategory,
  onCategoryChange,
  selectedTheme,
  onThemeChange,
  selectedOrg,
  onOrgChange,
  themes,
  organizations,
  onReset
}) => {
  const [themeSearch, setThemeSearch] = useState('');
  const [orgSearch, setOrgSearch] = useState('');
  const [themeOpen, setThemeOpen] = useState(false);
  const [orgOpen, setOrgOpen] = useState(false);

  const filteredThemes = themes.filter(t => 
    t.toLowerCase().includes(themeSearch.toLowerCase())
  );

  const filteredOrgs = organizations.filter(o => 
    o.toLowerCase().includes(orgSearch.toLowerCase())
  );

  return (
    <div className="sidebar-container" style={styles.sidebar}>
      <div style={styles.titleRow}>
        <div style={styles.titleGroup}>
          <Filter size={18} style={{ color: 'var(--text-secondary)' }} />
          <h3 style={styles.heading}>Filters</h3>
        </div>
        <button className="reset-btn-hover" style={styles.resetButton} onClick={onReset}>
          <RefreshCw size={14} />
          Reset
        </button>
      </div>

      {/* Category Filter */}
      <div style={styles.filterSection}>
        <span style={styles.label}>Category</span>
        <div style={styles.buttonGroup}>
          {['All', 'Software', 'Hardware'].map((cat) => {
            const isActive = selectedCategory === cat;
            let badgeClass = 'badge-white';
            if (isActive) {
              if (cat === 'Software') badgeClass = 'badge-purple';
              else if (cat === 'Hardware') badgeClass = 'badge-saffron';
              else badgeClass = 'badge-blue';
            }
            return (
              <button
                key={cat}
                className={`badge ${badgeClass}`}
                style={{
                  ...styles.catButton,
                  border: isActive ? '1.5px solid currentColor' : '1px solid var(--border-medium)',
                  fontWeight: isActive ? '700' : '500',
                  opacity: isActive ? 1 : 0.7,
                }}
                onClick={() => onCategoryChange(cat)}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Theme Filter Dropdown */}
      <div style={styles.filterSection}>
        <span style={styles.label}>Theme ({themes.length})</span>
        <div style={styles.dropdownContainer}>
          <button 
            style={styles.dropdownToggle} 
            onClick={() => {
              setThemeOpen(!themeOpen);
              setOrgOpen(false);
            }}
          >
            <span style={styles.dropdownText}>
              {selectedTheme || 'All Themes'}
            </span>
            <ChevronDown size={16} style={{
              transform: themeOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s'
            }} />
          </button>
          
          {themeOpen && (
            <div style={styles.dropdownMenu}>
              <div style={styles.searchBoxWrapper}>
                <Search size={14} style={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="Search theme..."
                  value={themeSearch}
                  onChange={(e) => setThemeSearch(e.target.value)}
                  style={styles.searchInput}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
              <div style={styles.optionsList}>
                <button
                  className="option-item-hover"
                  style={{
                    ...styles.optionItem,
                    fontWeight: !selectedTheme ? '700' : '400',
                    backgroundColor: !selectedTheme ? 'rgba(33, 150, 243, 0.05)' : 'transparent',
                  }}
                  onClick={() => {
                    onThemeChange('');
                    setThemeOpen(false);
                    setThemeSearch('');
                  }}
                >
                  <span>All Themes</span>
                  {!selectedTheme && <Check size={14} style={{ color: 'var(--blue-pastel-text)' }} />}
                </button>
                {filteredThemes.map((theme) => {
                  const isSelected = selectedTheme === theme;
                  return (
                    <button
                      key={theme}
                      className="option-item-hover"
                      style={{
                        ...styles.optionItem,
                        fontWeight: isSelected ? '700' : '400',
                        backgroundColor: isSelected ? 'rgba(33, 150, 243, 0.05)' : 'transparent',
                      }}
                      onClick={() => {
                        onThemeChange(theme);
                        setThemeOpen(false);
                        setThemeSearch('');
                      }}
                    >
                      <span style={styles.optionText}>{theme}</span>
                      {isSelected && <Check size={14} style={{ color: 'var(--blue-pastel-text)' }} />}
                    </button>
                  );
                })}
                {filteredThemes.length === 0 && (
                  <div style={styles.noResults}>No themes found</div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Organization Filter Dropdown */}
      <div style={styles.filterSection}>
        <span style={styles.label}>Ministry / Organization ({organizations.length})</span>
        <div style={styles.dropdownContainer}>
          <button 
            style={styles.dropdownToggle} 
            onClick={() => {
              setOrgOpen(!orgOpen);
              setThemeOpen(false);
            }}
          >
            <span style={styles.dropdownText}>
              {selectedOrg || 'All Organizations'}
            </span>
            <ChevronDown size={16} style={{
              transform: orgOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s'
            }} />
          </button>
          
          {orgOpen && (
            <div style={styles.dropdownMenu}>
              <div style={styles.searchBoxWrapper}>
                <Search size={14} style={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="Search organization..."
                  value={orgSearch}
                  onChange={(e) => setOrgSearch(e.target.value)}
                  style={styles.searchInput}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
              <div style={styles.optionsList}>
                <button
                  className="option-item-hover"
                  style={{
                    ...styles.optionItem,
                    fontWeight: !selectedOrg ? '700' : '400',
                    backgroundColor: !selectedOrg ? 'rgba(33, 150, 243, 0.05)' : 'transparent',
                  }}
                  onClick={() => {
                    onOrgChange('');
                    setOrgOpen(false);
                    setOrgSearch('');
                  }}
                >
                  <span>All Organizations</span>
                  {!selectedOrg && <Check size={14} style={{ color: 'var(--blue-pastel-text)' }} />}
                </button>
                {filteredOrgs.map((org) => {
                  const isSelected = selectedOrg === org;
                  return (
                    <button
                      key={org}
                      className="option-item-hover"
                      style={{
                        ...styles.optionItem,
                        fontWeight: isSelected ? '700' : '400',
                        backgroundColor: isSelected ? 'rgba(33, 150, 243, 0.05)' : 'transparent',
                      }}
                      onClick={() => {
                        onOrgChange(org);
                        setOrgOpen(false);
                        setOrgSearch('');
                      }}
                    >
                      <span style={styles.optionText}>{org}</span>
                      {isSelected && <Check size={14} style={{ color: 'var(--blue-pastel-text)' }} />}
                    </button>
                  );
                })}
                {filteredOrgs.length === 0 && (
                  <div style={styles.noResults}>No organizations found</div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  sidebar: {
    backgroundColor: 'var(--bg-secondary)',
    borderRadius: 'var(--radius-lg)',
    padding: '24px',
    boxShadow: 'var(--shadow-sm)',
    border: '1px solid var(--border-light)',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    position: 'sticky',
    top: '24px',
    alignSelf: 'flex-start',
    width: '100%',
  },
  titleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid var(--border-light)',
    paddingBottom: '12px',
  },
  titleGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  heading: {
    fontSize: '16px',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  resetButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    padding: '4px 8px',
    borderRadius: 'var(--radius-sm)',
    transition: 'all 0.2s',
  },
  filterSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  catButton: {
    cursor: 'pointer',
    outline: 'none',
    padding: '6px 14px',
    fontSize: '13px',
    transition: 'all 0.15s ease-in-out',
  },
  dropdownContainer: {
    position: 'relative',
    width: '100%',
  },
  dropdownToggle: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 14px',
    backgroundColor: '#F8FAFC',
    border: '1px solid var(--border-medium)',
    borderRadius: 'var(--radius-md)',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    color: 'var(--text-primary)',
    textAlign: 'left',
    transition: 'border-color 0.15s',
  },
  dropdownText: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    marginRight: '8px',
  },
  dropdownMenu: {
    position: 'absolute',
    top: 'calc(100% + 6px)',
    left: 0,
    right: 0,
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--border-medium)',
    borderRadius: 'var(--radius-md)',
    boxShadow: 'var(--shadow-lg)',
    zIndex: 100,
    maxHeight: '300px',
    display: 'flex',
    flexDirection: 'column',
  },
  searchBoxWrapper: {
    display: 'flex',
    alignItems: 'center',
    padding: '8px 12px',
    borderBottom: '1px solid var(--border-light)',
    backgroundColor: '#F8FAFC',
    borderTopLeftRadius: 'var(--radius-md)',
    borderTopRightRadius: 'var(--radius-md)',
  },
  searchIcon: {
    color: 'var(--text-muted)',
    marginRight: '8px',
  },
  searchInput: {
    width: '100%',
    border: 'none',
    background: 'transparent',
    fontSize: '13px',
    color: 'var(--text-primary)',
    outline: 'none',
  },
  optionsList: {
    overflowY: 'auto',
    flex: 1,
    padding: '4px 0',
  },
  optionItem: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 16px',
    border: 'none',
    background: 'none',
    textAlign: 'left',
    fontSize: '13px',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    transition: 'background-color 0.15s',
  },
  optionText: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    paddingRight: '8px',
  },
  noResults: {
    padding: '12px 16px',
    fontSize: '13px',
    color: 'var(--text-muted)',
    textAlign: 'center',
  }
};

export default SidebarFilters;
