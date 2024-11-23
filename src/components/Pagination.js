import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const Pagination = ({ totalPages, currentPage, onPageChange }) => {
    // Function to calculate the page numbers to show with ellipses
    const getPageNumbers = () => {
        const pages = [];
        if (totalPages <= 5) {
            // If total pages are 5 or less, show all the page numbers
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        }
        else {
            // Display the first page, and ellipses when necessary
            pages.push(1); // Always show first page
            // Show ellipses if current page is far enough from the first few pages
            if (currentPage > 3)
                pages.push('...');
            // Show the pages around the current page
            for (let i = Math.max(2, currentPage - 1); i <= Math.min(currentPage + 1, totalPages - 1); i++) {
                pages.push(i);
            }
            // Show ellipses if current page is far from the last page
            if (currentPage < totalPages - 2)
                pages.push('...');
            // Always show the last page
            pages.push(totalPages);
        }
        return pages;
    };
    // Function to handle page change on button click
    const handlePageClick = (page) => {
        if (page >= 1 && page <= totalPages) {
            onPageChange(page);
        }
    };
    const pages = getPageNumbers();
    return (_jsx("nav", { children: _jsxs("ul", { className: "pagination justify-content-center", children: [_jsx("li", { className: `page-item ${currentPage === 1 ? 'disabled' : ''}`, children: _jsx("button", { className: "page-link", onClick: () => handlePageClick(1), "aria-label": "First", disabled: currentPage === 1, children: "First" }) }), _jsx("li", { className: `page-item ${currentPage === 1 ? 'disabled' : ''}`, children: _jsx("button", { className: "page-link", onClick: () => handlePageClick(currentPage - 1), "aria-label": "Previous", disabled: currentPage === 1, children: "\u00AB " }) }), pages.map((page, index) => (_jsx("li", { className: `page-item ${page === currentPage ? 'active' : ''} ${page === '...' ? 'disabled' : ''}`, children: page === '...' ? (_jsx("span", { className: "page-link", children: "..." })) : (_jsx("button", { className: "page-link", onClick: () => handlePageClick(page), children: page })) }, index))), _jsx("li", { className: `page-item ${currentPage === totalPages ? 'disabled' : ''}`, children: _jsx("button", { className: "page-link", onClick: () => handlePageClick(currentPage + 1), "aria-label": "Next", disabled: currentPage === totalPages, children: "\u00BB " }) }), _jsx("li", { className: `page-item ${currentPage === totalPages ? 'disabled' : ''}`, children: _jsx("button", { className: "page-link", onClick: () => handlePageClick(totalPages), "aria-label": "Last", disabled: currentPage === totalPages, children: "Last" }) })] }) }));
};
export default Pagination;
