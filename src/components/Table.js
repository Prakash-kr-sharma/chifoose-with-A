import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import Pagination from './Pagination'; // Import Pagination component
const Table = ({ data, columns, itemsPerPage }) => {
    const [currentPage, setCurrentPage] = useState(1);
    // Pagination logic
    const totalPages = Math.ceil(data.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentData = data.slice(startIndex, endIndex);
    const handlePageChange = (page) => {
        setCurrentPage(page);
    };
    return (_jsxs("div", { children: [_jsx("div", { className: "table-responsive", children: _jsxs("table", { className: "table table-striped table-bordered", children: [_jsx("thead", { children: _jsx("tr", { children: columns.map((col, index) => (_jsx("th", { children: col }, index))) }) }), _jsx("tbody", { children: currentData.map((row, rowIndex) => (_jsx("tr", { children: columns.map((col, colIndex) => (_jsx("td", { children: row[col] }, colIndex))) }, rowIndex))) })] }) }), _jsx(Pagination, { totalPages: totalPages, currentPage: currentPage, onPageChange: handlePageChange })] }));
};
export default Table;
