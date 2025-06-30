"use client";

import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function Pagination({
  currentPage: _currentPage, // deprecated, for backward compatibility
  totalPages,
  onPageChange,
  itemsPerPage = 12,
  totalItems,
  showItemsCount = true,
  className = "",
  pageParam = "page",
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Get current page from search params
  const pageFromParams = Number(searchParams.get(pageParam)) || 1;
  const currentPage = pageFromParams;

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      }
    }
    return pages;
  };

  // Handle page change by updating the URL
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      // Create new URLSearchParams from current URL to avoid enumerating searchParams object
      const currentUrl = new URL(window.location.href);
      const params = new URLSearchParams(currentUrl.search);

      // Update only the page parameter
      params.set(pageParam, page);

      router.push(`${pathname}?${params.toString()}`);
      // Optionally call onPageChange for legacy support
      if (onPageChange) onPageChange(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Calculate items info
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      {/* Items Count Display */}
      {showItemsCount && totalItems > 0 && (
        <div className="text-sm text-gray-600 text-center">
          عرض {startItem} إلى {endItem} من أصل {totalItems} عنصر
          {totalItems === 1 ? "" : totalItems === 2 ? "ين" : ""}
        </div>
      )}
      {/* Pagination Controls */}
      <section className="flex justify-center gap-2" aria-label="تصفح الصفحات">
        {/* Previous Button */}
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`w-10 h-10 flex items-center justify-center rounded-lg border transition-colors ${
            currentPage === 1
              ? "border-gray-200 text-gray-400 cursor-not-allowed"
              : "border-gray-300 hover:bg-primary-50 hover:border-primary-500"
          }`}
          aria-label="الصفحة السابقة"
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
        {/* Page Numbers */}
        {getPageNumbers().map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === "number" && handlePageChange(page)}
            disabled={page === "..."}
            className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
              page === currentPage
                ? "bg-primary-500 text-white"
                : page === "..."
                ? "text-gray-400 cursor-default"
                : "border border-gray-300 hover:bg-primary-50 hover:border-primary-500"
            }`}
            aria-label={typeof page === "number" ? `صفحة ${page}` : undefined}
            aria-current={page === currentPage ? "page" : undefined}
          >
            {page}
          </button>
        ))}
        {/* Next Button */}
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`w-10 h-10 flex items-center justify-center rounded-lg border transition-colors ${
            currentPage === totalPages
              ? "border-gray-200 text-gray-400 cursor-not-allowed"
              : "border-gray-300 hover:bg-primary-50 hover:border-primary-500"
          }`}
          aria-label="الصفحة التالية"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
      </section>
      {/* Page Info */}
      <div className="text-sm text-gray-500">
        الصفحة {currentPage} من {totalPages}
      </div>
    </div>
  );
}

export default Pagination;
