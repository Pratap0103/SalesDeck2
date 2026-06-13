import React, { useState } from 'react';
import { Card, CardContent } from './Card';
import { Search, Filter, Download, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

const DataTable = ({ 
  title, 
  description, 
  columns, 
  data, 
  onAdd, 
  addLabel = "Add New",
  searchPlaceholder = "Search...",
  actions
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Filter data based on search term
  const filteredData = data.filter(row => {
    return Object.values(row).some(value => 
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const currentData = filteredData.slice(
    (currentPage - 1) * rowsPerPage, 
    currentPage * rowsPerPage
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {title && (
          <div>
            <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight">{title}</h1>
            {description && <p className="text-[hsl(var(--muted-foreground))] mt-1">{description}</p>}
          </div>
        )}
        <div className={`flex items-center gap-2 ${!title ? 'w-full justify-end' : ''}`}>
          {actions}
          <button className="btn-secondary flex items-center gap-2">
            <Filter className="h-4 w-4" /> Filter
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Download className="h-4 w-4" /> Export
          </button>
          {onAdd && (
            <button onClick={onAdd} className="btn-primary flex items-center gap-2">
              <Plus className="h-4 w-4" /> {addLabel}
            </button>
          )}
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 w-full"
              />
            </div>
            <div className="text-sm text-slate-500">
              Showing {filteredData.length} entries
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
                <tr>
                  {columns.map((col, index) => (
                    <th key={index} className="px-6 py-4 font-medium">{col.header}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {currentData.length > 0 ? (
                  currentData.map((row, rowIndex) => (
                    <tr key={rowIndex} className="hover:bg-slate-50/50 transition-colors">
                      {columns.map((col, colIndex) => (
                        <td key={colIndex} className="px-6 py-4">
                          {col.cell ? col.cell(row) : row[col.accessor]}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length} className="px-6 py-12 text-center text-slate-500">
                      No records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="p-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-sm text-slate-500">
                Page {currentPage} of {totalPages}
              </span>
              <div className="flex gap-1">
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded hover:bg-slate-100 disabled:opacity-50 text-slate-600"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded hover:bg-slate-100 disabled:opacity-50 text-slate-600"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DataTable;
