import React from 'react';

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({ totalPages, currentPage, onPageChange }: PaginationProps) => {
  
  // Function to calculate the page numbers to show with ellipses
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    
    if (totalPages <= 5) {
      // If total pages are 5 or less, show all the page numbers
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Display the first page, and ellipses when necessary
      pages.push(1); // Always show first page

      // Show ellipses if current page is far enough from the first few pages
      if (currentPage > 3) pages.push('...');

      // Show the pages around the current page
      for (let i = Math.max(2, currentPage - 1); i <= Math.min(currentPage + 1, totalPages - 1); i++) {
        pages.push(i);
      }

      // Show ellipses if current page is far from the last page
      if (currentPage < totalPages - 2) pages.push('...');

      // Always show the last page
      pages.push(totalPages);
    }

    return pages;
  };

  // Function to handle page change on button click
  const handlePageClick = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const pages = getPageNumbers();

  return (
    <nav>
      <ul className="pagination justify-content-center">
        {/* First Button */}
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button
            className="page-link"
            onClick={() => handlePageClick(1)}
            aria-label="First"
            disabled={currentPage === 1}
          >
            First
          </button>
        </li>

        {/* Previous Button */}
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button
            className="page-link"
            onClick={() => handlePageClick(currentPage - 1)}
            aria-label="Previous"
            disabled={currentPage === 1}
          >
            &laquo; {/* Left arrow for Previous */}
          </button>
        </li>

        {/* Page Numbers */}
        {pages.map((page, index) => (
          <li
            key={index}
            className={`page-item ${page === currentPage ? 'active' : ''} ${page === '...' ? 'disabled' : ''}`}
          >
            {page === '...' ? (
              <span className="page-link">...</span>
            ) : (
              <button className="page-link" onClick={() => handlePageClick(page as number)}>
                {page}
              </button>
            )}
          </li>
        ))}

        {/* Next Button */}
        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button
            className="page-link"
            onClick={() => handlePageClick(currentPage + 1)}
            aria-label="Next"
            disabled={currentPage === totalPages}
          >
            &raquo; {/* Right arrow for Next */}
          </button>
        </li>

        {/* Last Button */}
        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button
            className="page-link"
            onClick={() => handlePageClick(totalPages)}
            aria-label="Last"
            disabled={currentPage === totalPages}
          >
            Last
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
