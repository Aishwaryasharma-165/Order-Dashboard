import { ChevronLeft, ChevronRight } from 'lucide-react';
import { clsx } from '../../utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: PaginationProps) {
  const from = (currentPage - 1) * pageSize + 1;
  const to = Math.min(currentPage * pageSize, totalItems);

  const canPrev = currentPage > 1;
  const canNext = currentPage < totalPages;

  const pageNumbers = buildPageNumbers(currentPage, totalPages);

  return (
    <div className="flex items-center justify-between px-4 lg:px-6 py-3 border-t border-zinc-100 bg-white">
      <span className="text-xs text-zinc-400 hidden sm:block">
        {from}–{to} of {totalItems} orders
      </span>

      <div className="flex items-center gap-1 mx-auto sm:mx-0">
        <PaginationButton
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!canPrev}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </PaginationButton>

        {pageNumbers.map((page, idx) =>
          page === '...' ? (
            <span
              key={`ellipsis-${idx}`}
              className="w-7 text-center text-xs text-zinc-400"
            >
              …
            </span>
          ) : (
            <PaginationButton
              key={page}
              onClick={() => onPageChange(page as number)}
              isActive={page === currentPage}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </PaginationButton>
          )
        )}

        <PaginationButton
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!canNext}
          aria-label="Next page"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </PaginationButton>
      </div>
    </div>
  );
}

interface PaginationButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isActive?: boolean;
  children: React.ReactNode;
  'aria-label'?: string;
  'aria-current'?: 'page' | undefined;
}

function PaginationButton({
  onClick,
  disabled,
  isActive,
  children,
  ...rest
}: PaginationButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'h-7 min-w-[28px] px-1.5 rounded text-xs font-medium flex items-center justify-center',
        'transition-colors duration-100',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        isActive
          ? 'bg-zinc-900 text-white'
          : 'text-zinc-600 hover:bg-zinc-100'
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

function buildPageNumbers(
  currentPage: number,
  totalPages: number
): (number | '...')[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pageNumbers: (number | '...')[] = [1];

  if (currentPage > 3) {
    pageNumbers.push('...');
  }

  for (
    let pageNum = Math.max(2, currentPage - 1);
    pageNum <= Math.min(totalPages - 1, currentPage + 1);
    pageNum++
  ) {
    pageNumbers.push(pageNum);
  }

  if (currentPage < totalPages - 2) {
    pageNumbers.push('...');
  }

  pageNumbers.push(totalPages);

  return pageNumbers;
}
