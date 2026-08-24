import React, { useState, useMemo, useEffect } from 'react';
import data from './data.json';
import DashboardMetrics from './components/DashboardMetrics';
import SidebarFilters from './components/SidebarFilters';
import ProblemCard from './components/ProblemCard';
import ProblemDetailsModal from './components/ProblemDetailsModal';
import Pagination from './components/Pagination';
import { Search, Download, RefreshCw, Layers, Award, Terminal, HardDrive, Globe, User, Code, Briefcase } from 'lucide-react';

const ITEMS_PER_PAGE = 12;

function App() {
  // State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTheme, setSelectedTheme] = useState('');
  const [selectedOrg, setSelectedOrg] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStatement, setSelectedStatement] = useState(null);

  // Extract all statements
  const allStatements = useMemo(() => {
    return data.problem_statements || [];
  }, []);

  // Extract unique themes and organizations for filtering dropdown lists
  const themes = useMemo(() => {
    const list = allStatements
      .map(s => s.theme)
      .filter((v, i, self) => v && self.indexOf(v) === i);
    return list.sort();
  }, [allStatements]);

  const organizations = useMemo(() => {
    const list = allStatements
      .map(s => s.organization)
      .filter((v, i, self) => v && self.indexOf(v) === i);
    return list.sort();
  }, [allStatements]);

  // Compute live dashboard metrics based on filtered or all statements
  // We will compute general metrics based on ALL statements to provide a global view
  const stats = useMemo(() => {
    const total = allStatements.length;
    const software = allStatements.filter(s => s.category?.toLowerCase() === 'software').length;
    const hardware = allStatements.filter(s => s.category?.toLowerCase() === 'hardware').length;
    return {
      total,
      software,
      hardware,
      themes: themes.length,
      organizations: organizations.length
    };
  }, [allStatements, themes, organizations]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, selectedTheme, selectedOrg]);

  // Filtering Logic
  const filteredStatements = useMemo(() => {
    return allStatements.filter((item) => {
      // Category Filter
      if (selectedCategory !== 'All') {
        if (item.category?.toLowerCase() !== selectedCategory.toLowerCase()) {
          return false;
        }
      }

      // Theme Filter
      if (selectedTheme) {
        if (item.theme !== selectedTheme) {
          return false;
        }
      }

      // Organization Filter
      if (selectedOrg) {
        if (item.organization !== selectedOrg) {
          return false;
        }
      }

      // Search Query Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const psId = (item["problem statement id"] || '').toLowerCase();
        const psNo = (item["ps number"] || '').toLowerCase();
        const title = (item["problem statement title"] || '').toLowerCase();
        const desc = (item["description"] || '').toLowerCase();
        const org = (item["organization"] || '').toLowerCase();
        const dept = (item["department"] || '').toLowerCase();
        const cat = (item["category"] || '').toLowerCase();
        const theme = (item["theme"] || '').toLowerCase();

        const match = 
          psId.includes(query) ||
          psNo.includes(query) ||
          title.includes(query) ||
          desc.includes(query) ||
          org.includes(query) ||
          dept.includes(query) ||
          cat.includes(query) ||
          theme.includes(query);

        if (!match) return false;
      }

      return true;
    });
  }, [allStatements, searchQuery, selectedCategory, selectedTheme, selectedOrg]);

  // Paginated statements
  const paginatedStatements = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredStatements.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredStatements, currentPage]);

  const totalPages = Math.ceil(filteredStatements.length / ITEMS_PER_PAGE);

  // Reset all filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedTheme('');
    setSelectedOrg('');
    setCurrentPage(1);
  };

  // Export Filtered statements to CSV
  const handleExportCSV = () => {
    if (filteredStatements.length === 0) return;

    // Headers
    const headers = [
      'Problem Statement ID',
      'PS Number',
      'Problem Title',
      'Category',
      'Theme',
      'Organization',
      'Department',
      'Submitted Idea Count',
      'Deadline',
      'Description'
    ];

    // Rows
    const rows = filteredStatements.map(s => [
      s["problem statement id"] || '',
      s["ps number"] || '',
      `"${(s["problem statement title"] || '').replace(/"/g, '""')}"`,
      s.category || '',
      s.theme || '',
      `"${(s.organization || '').replace(/"/g, '""')}"`,
      `"${(s.department || '').replace(/"/g, '""')}"`,
      s["submitted idea(s) count"] || '0/500',
      s["deadline for idea submission"] || '20 September 2026',
      `"${(s.description || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 
      "data:text/csv;charset=utf-8," + 
      [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `sih2026_problem_statements_filtered.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export Filtered statements to JSON
  const handleExportJSON = () => {
    if (filteredStatements.length === 0) return;
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(filteredStatements, null, 2)
    )}`;
    const link = document.createElement("a");
    link.setAttribute("href", jsonString);
    link.setAttribute("download", `sih2026_problem_statements_filtered.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={styles.appContainer}>
      {/* Tricolor Top Bar Accent */}
      <div style={styles.tricolorBar}>
        <div style={{ ...styles.colorStrip, backgroundColor: '#FF9933' }}></div>
        <div style={{ ...styles.colorStrip, backgroundColor: '#FFFFFF' }}></div>
        <div style={{ ...styles.colorStrip, backgroundColor: '#138808' }}></div>
      </div>

      {/* Hero Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logoGroup}>
            <div className="logo-circle" style={styles.logoCircle}>
              <Award size={36} style={{ color: '#FF9933' }} />
            </div>
            <div>
              <h1 className="header-title" style={styles.headerTitle}>SIH 2026 Browser</h1>
              <p className="header-subtitle" style={styles.headerSubtitle}>
                Smart India Hackathon • Problem Statement Exploration Hub
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main style={styles.main}>
        {/* Statistics Dashboard */}
        <DashboardMetrics stats={stats} />

        {/* Search Bar Section */}
        <div style={styles.searchBarSection}>
          <div className="search-container" style={styles.searchContainer}>
            <Search size={20} style={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search problem statements by ID, Title, Description, Organization..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
            {searchQuery && (
              <button 
                style={styles.clearSearchBtn}
                onClick={() => setSearchQuery('')}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Content Layout: Filters + Cards */}
        <div className="layout-grid" style={styles.layoutGrid}>
          {/* Sidebar Filters */}
          <div style={styles.filterSidebarCol}>
            <SidebarFilters
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedTheme={selectedTheme}
              onThemeChange={setSelectedTheme}
              selectedOrg={selectedOrg}
              onOrgChange={setSelectedOrg}
              themes={themes}
              organizations={organizations}
              onReset={handleResetFilters}
            />
          </div>

          {/* Cards Grid */}
          <div style={styles.cardsCol}>
            <div className="results-info-row-responsive" style={styles.resultsInfoRow}>
              <div className="results-left-responsive" style={styles.resultsLeft}>
                <span style={styles.resultsText}>
                  Showing <strong>{filteredStatements.length}</strong> of <strong>{allStatements.length}</strong> problem statements
                </span>
                {(selectedCategory !== 'All' || selectedTheme || selectedOrg || searchQuery) && (
                  <button style={styles.inlineResetBtn} onClick={handleResetFilters}>
                    <RefreshCw size={12} />
                    Clear Filters
                  </button>
                )}
              </div>
              
              <div className="export-controls-responsive" style={styles.exportControls}>
                <button 
                  className="badge badge-white"
                  style={{ ...styles.exportBtn, color: 'var(--text-secondary)', padding: '6px 12px', fontSize: '12px' }}
                  onClick={handleExportJSON}
                  disabled={filteredStatements.length === 0}
                >
                  <Download size={12} />
                  Export JSON
                </button>
                <button 
                  className="badge badge-saffron"
                  style={{ ...styles.exportBtn, padding: '6px 12px', fontSize: '12px' }}
                  onClick={handleExportCSV}
                  disabled={filteredStatements.length === 0}
                >
                  <Download size={12} />
                  Export CSV
                </button>
              </div>
            </div>

            {paginatedStatements.length > 0 ? (
              <>
                <div style={styles.cardsGrid}>
                  {paginatedStatements.map((item) => (
                    <ProblemCard
                      key={item["problem statement id"]}
                      statement={item}
                      searchQuery={searchQuery}
                      onClick={() => setSelectedStatement(item)}
                    />
                  ))}
                </div>
                
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </>
            ) : (
              <div style={styles.noResultsCard}>
                <Layers size={48} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
                <h3>No Problem Statements Match Your Criteria</h3>
                <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                  Try relaxing your search terms or clearing filters to explore all items.
                </p>
                <button 
                  className="badge badge-blue" 
                  style={{ marginTop: '20px', padding: '8px 16px', cursor: 'pointer' }}
                  onClick={handleResetFilters}
                >
                  Show All Statements
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={styles.appFooter}>
        <div className="footer-content" style={styles.footerContent}>
          <div style={styles.footerItem}>
            <User size={16} style={styles.footerIcon} />
            <span>Author: <strong>Anurag Shre</strong></span>
          </div>
          <div style={styles.footerLinks}>
            <a 
              href="https://github.com/Sovereign-Immortal/SIH-2026-Browser" 
              target="_blank" 
              rel="noopener noreferrer"
              className="footer-link-hover"
              style={styles.footerLink}
            >
              <Code size={16} />
              <span>Repository</span>
            </a>
            <span style={styles.footerDivider}>•</span>
            <a 
              href="https://www.linkedin.com/in/anuragshre/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="footer-link-hover"
              style={styles.footerLink}
            >
              <Briefcase size={16} />
              <span>LinkedIn</span>
            </a>
            <span style={styles.footerDivider}>•</span>
            <a 
              href="https://sih.gov.in/sih2026PS" 
              target="_blank" 
              rel="noopener noreferrer"
              className="footer-link-hover"
              style={styles.footerLink}
            >
              <Globe size={16} />
              <span>SIH Source</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Detail Modal */}
      {selectedStatement && (
        <ProblemDetailsModal
          statement={selectedStatement}
          onClose={() => setSelectedStatement(null)}
        />
      )}
    </div>
  );
}

const styles = {
  appContainer: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    width: '100%',
  },
  tricolorBar: {
    display: 'flex',
    height: '6px',
    width: '100%',
  },
  colorStrip: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    borderBottom: '1px solid var(--border-light)',
    padding: '24px 5%',
  },
  headerContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
  },
  logoGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  logoCircle: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    backgroundColor: '#FFF3E0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-sm)',
    border: '1px solid var(--saffron-pastel-border)',
  },
  headerTitle: {
    fontSize: '24px',
    fontWeight: '800',
    letterSpacing: '-0.5px',
    color: 'var(--text-primary)',
  },
  headerSubtitle: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    fontWeight: '500',
    marginTop: '2px',
  },
  exportControls: {
    display: 'flex',
    gap: '10px',
  },
  exportBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 16px',
    fontSize: '13px',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: 'var(--shadow-sm)',
    transition: 'all 0.2s',
  },
  main: {
    flex: 1,
    width: '100%',
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '32px 5% 48px',
    display: 'flex',
    flexDirection: 'column',
  },
  searchBarSection: {
    marginBottom: '24px',
    width: '100%',
  },
  searchContainer: {
    backgroundColor: '#FFFFFF',
    border: '1.5px solid var(--border-medium)',
    borderRadius: 'var(--radius-md)',
    padding: '4px 16px',
    display: 'flex',
    alignItems: 'center',
    boxShadow: 'var(--shadow-sm)',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    width: '100%',
  },
  searchIcon: {
    color: 'var(--text-muted)',
    marginRight: '12px',
    flexShrink: 0,
  },
  searchInput: {
    width: '100%',
    height: '44px',
    border: 'none',
    outline: 'none',
    fontSize: '14px',
    color: 'var(--text-primary)',
    fontWeight: '500',
  },
  clearSearchBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    fontSize: '12px',
    fontWeight: '700',
    cursor: 'pointer',
    padding: '4px 8px',
    borderRadius: 'var(--radius-sm)',
    backgroundColor: '#f1f5f9',
    marginLeft: '10px',
  },
  layoutGrid: {
    display: 'grid',
    gridTemplateColumns: '300px 1fr',
    gap: '32px',
    alignItems: 'start',
    width: '100%',
  },
  filterSidebarCol: {
    width: '100%',
  },
  cardsCol: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  resultsInfoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
    flexWrap: 'wrap',
    gap: '12px',
    width: '100%',
  },
  resultsLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  resultsText: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
  },
  inlineResetBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: 'none',
    border: 'none',
    color: 'var(--saffron-pastel-text)',
    fontSize: '13px',
    fontWeight: '700',
    cursor: 'pointer',
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
    width: '100%',
  },
  noResultsCard: {
    backgroundColor: '#FFFFFF',
    border: '1px solid var(--border-light)',
    borderRadius: 'var(--radius-lg)',
    padding: '48px 24px',
    textAlign: 'center',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appFooter: {
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid var(--border-light)',
    padding: '24px 5%',
    marginTop: 'auto',
    textAlign: 'center',
  },
  footerContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    fontSize: '13px',
    color: 'var(--text-muted)',
    fontWeight: '500',
  },
  footerLinks: {
    display: 'flex',
    gap: '16px',
    alignItems: 'center',
  },
  footerLink: {
    fontWeight: '600',
    color: 'var(--text-muted)',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'color 0.2s',
  },
  footerItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: 'var(--text-secondary)',
    fontSize: '13px',
  },
  footerIcon: {
    color: 'var(--text-muted)',
  },
  footerDivider: {
    color: 'rgba(0, 0, 0, 0.15)',
  }
};

export default App;
