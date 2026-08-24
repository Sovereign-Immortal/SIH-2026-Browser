import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  // Generate page numbers with ellipsis where needed
  const getPageNumbers = () => {
    const pages = [];
    const delta = 2; // Number of pages to show before and after current page

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 || 
        i === totalPages || 
        (i >= currentPage - delta && i <= currentPage + delta)
      ) {
        pages.push(i);
      } else if (
        i === currentPage - delta - 1 || 
        i === currentPage + delta + 1
      ) {
        pages.push('...');
      }
    }

    // Filter out consecutive duplicate ellipsis
    return pages.filter((item, index, self) => 
      item !== '...' || self[index - 1] !== '...'
    );
  };

  const pageNumbers = getPageNumbers();

  return (
    <div style={styles.container}>
      {/* Previous Button */}
      <button 
        style={{
          ...styles.arrowBtn,
          opacity: currentPage === 1 ? 0.4 : 1,
          cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
        }}
        onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <ChevronLeft size={16} />
        <span>Prev</span>
      </button>

      {/* Page Numbers */}
      <div style={styles.pagesList}>
        {pageNumbers.map((num, idx) => {
          if (num === '...') {
            return (
              <span key={`ell-${idx}`} style={styles.ellipsis}>
                ...
              </span>
            );
          }

          const isActive = currentPage === num;
          return (
            <button
              key={num}
              style={{
                ...styles.pageBtn,
                backgroundColor: isActive ? 'var(--saffron-pastel-bg)' : '#FFFFFF',
                color: isActive ? 'var(--saffron-pastel-text)' : 'var(--text-primary)',
                borderColor: isActive ? 'var(--saffron-pastel-border)' : 'var(--border-light)',
                fontWeight: isActive ? '700' : '500',
              }}
              onClick={() => onPageChange(num)}
            >
              {num}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button 
        style={{
          ...styles.arrowBtn,
          opacity: currentPage === totalPages ? 0.4 : 1,
          cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
        }}
        onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <span>Next</span>
        <ChevronRight size={16} />
      </button>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '16px',
    marginTop: '32px',
    marginBottom: '40px',
    userSelect: 'none',
  },
  arrowBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    padding: '8px 14px',
    backgroundColor: '#FFFFFF',
    border: '1px solid var(--border-light)',
    borderRadius: 'var(--radius-md)',
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    transition: 'all 0.15s',
    outline: 'none',
  },
  pagesList: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  pageBtn: {
    width: '38px',
    height: '38px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid',
    borderRadius: 'var(--radius-md)',
    fontSize: '13px',
    cursor: 'pointer',
    transition: 'all 0.15s',
    outline: 'none',
  },
  ellipsis: {
    fontSize: '14px',
    color: 'var(--text-muted)',
    width: '24px',
    textAlign: 'center',
  }
};

export default Pagination;
