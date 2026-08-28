import React from 'react';

export interface Column<T> {
  header: string;
  accessor?: keyof T | ((item: T, index: number) => React.ReactNode);
  className?: string;
  width?: string;
}

interface LedgerTableProps<T> {
  data: T[];
  columns: Column<T>[];
  keyExtractor: (item: T, index: number) => string;
  showIndex?: boolean;
  emptyMessage?: string;
  className?: string;
}

export function LedgerTable<T>({
  data,
  columns,
  keyExtractor,
  showIndex = true,
  emptyMessage = 'No matching registry records found.',
  className = '',
}: LedgerTableProps<T>) {
  return (
    <div
      className={`w-full overflow-hidden rounded-2xl ${className}`}
      style={{
        background: '#FAFAF8',
        border: '1px solid rgba(58,92,53,0.15)',
        boxShadow: '0 2px 16px rgba(45,74,45,0.07)',
      }}
    >
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          {/* Header */}
          <thead>
            <tr
              className="font-mono text-[10px] uppercase tracking-wider"
              style={{
                background: '#EDE9E3',
                color: '#6B7B5E',
                borderBottom: '1px solid rgba(58,92,53,0.12)',
              }}
            >
              {showIndex && (
                <th className="px-5 py-3.5 font-semibold w-14 text-center" style={{ borderRight: '1px solid rgba(58,92,53,0.1)' }}>
                  #
                </th>
              )}
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className={`px-5 py-3.5 font-semibold ${col.className || ''}`}
                  style={{ borderRight: idx < columns.length - 1 ? '1px solid rgba(58,92,53,0.1)' : 'none', ...(col.width ? { width: col.width } : {}) }}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (showIndex ? 1 : 0)}
                  className="px-6 py-14 text-center font-sans text-sm"
                  style={{ color: '#6B7B5E' }}
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className="material-symbols-outlined text-4xl" style={{ color: '#B5B09C' }}>inbox</span>
                    <span>{emptyMessage}</span>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((item, rowIdx) => {
                const formattedIndex = String(rowIdx + 1).padStart(2, '0');
                return (
                  <tr
                    key={keyExtractor(item, rowIdx)}
                    className="ledger-row transition-colors duration-150"
                    style={{ borderTop: '1px solid rgba(58,92,53,0.08)' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#EDE9E3')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    {showIndex && (
                      <td
                        className="px-5 py-4 font-mono text-xs text-center font-semibold"
                        style={{ color: '#6B7B5E', borderRight: '1px solid rgba(58,92,53,0.1)' }}
                      >
                        {formattedIndex}
                      </td>
                    )}
                    {columns.map((col, colIdx) => {
                      let cellContent: React.ReactNode = null;
                      if (typeof col.accessor === 'function') {
                        cellContent = col.accessor(item, rowIdx);
                      } else if (col.accessor) {
                        cellContent = item[col.accessor] as unknown as React.ReactNode;
                      }
                      return (
                        <td
                          key={colIdx}
                          className={`px-5 py-4 font-sans text-sm min-w-0 break-words overflow-hidden ${col.className || ''}`}
                          style={{
                            color: '#2C3B28',
                            borderRight: colIdx < columns.length - 1 ? '1px solid rgba(58,92,53,0.08)' : 'none',
                          }}
                        >
                          {cellContent}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
