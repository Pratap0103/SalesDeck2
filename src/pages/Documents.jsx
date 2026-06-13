import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Folder, FileText, Upload, Search, Filter, MoreVertical, Download, Eye, AlertCircle } from 'lucide-react';

const Documents = () => {
  const [documents, setDocuments] = useState([]);
  const [activeFolder, setActiveFolder] = useState('All');
  
  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_documents') || '[]');
    setDocuments(rawData);
  }, []);

  const folders = [
    { name: 'All', icon: Folder },
    { name: 'Contracts', icon: FileText },
    { name: 'Invoices', icon: FileText },
    { name: 'GST', icon: FileText },
    { name: 'Quotations', icon: FileText },
    { name: 'KYC', icon: FileText },
  ];

  const filteredDocs = activeFolder === 'All' 
    ? documents 
    : documents.filter(d => d.category === activeFolder);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight">Documents Vault</h1>
          <p className="text-[hsl(var(--muted-foreground))] mt-1">Centralized repository for all business documents and contracts.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-primary flex items-center gap-2">
            <Upload className="h-4 w-4" /> Upload Document
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar Folders */}
        <Card className="md:col-span-1 h-fit">
          <CardHeader className="pb-3 border-b border-slate-100">
            <CardTitle className="text-sm text-slate-500 uppercase tracking-wider">Categories</CardTitle>
          </CardHeader>
          <CardContent className="p-3">
            <nav className="space-y-1">
              {folders.map(folder => (
                <button
                  key={folder.name}
                  onClick={() => setActiveFolder(folder.name)}
                  className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activeFolder === folder.name 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <folder.icon className={`h-4 w-4 ${activeFolder === folder.name ? 'text-blue-600' : 'text-slate-400'}`} />
                    {folder.name}
                  </div>
                  <span className="text-xs bg-white text-slate-500 px-2 py-0.5 rounded-full border border-slate-200">
                    {folder.name === 'All' ? documents.length : documents.filter(d => d.category === folder.name).length}
                  </span>
                </button>
              ))}
            </nav>
            
            <div className="mt-8">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-3">Alerts</h4>
              <div className="px-3 py-3 bg-red-50 rounded-lg border border-red-100 text-sm text-red-700 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                <p>3 GST Certificates expiring in next 15 days.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Document List */}
        <Card className="md:col-span-3">
          <CardHeader className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h2 className="text-lg font-semibold text-slate-800">{activeFolder} Documents</h2>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input type="text" placeholder="Search files..." className="input-field pl-9 w-full" />
              </div>
              <button className="btn-secondary p-2"><Filter className="h-4 w-4" /></button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 font-medium">Document Name</th>
                    <th className="px-6 py-4 font-medium">Category</th>
                    <th className="px-6 py-4 font-medium">Size</th>
                    <th className="px-6 py-4 font-medium">Uploaded By</th>
                    <th className="px-6 py-4 font-medium">Date</th>
                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredDocs.map((doc) => (
                    <tr key={doc.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-50 text-blue-600 rounded">
                            <FileText className="h-4 w-4" />
                          </div>
                          <span className="font-medium text-slate-900">{doc.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline">{doc.category}</Badge>
                      </td>
                      <td className="px-6 py-4 text-slate-500">{doc.size}</td>
                      <td className="px-6 py-4 text-slate-600">{doc.uploadedBy}</td>
                      <td className="px-6 py-4 text-slate-500">{new Date(doc.date).toLocaleDateString()}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1.5 text-slate-400 hover:text-blue-600 rounded hover:bg-blue-50" title="Preview">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="p-1.5 text-slate-400 hover:text-emerald-600 rounded hover:bg-emerald-50" title="Download">
                            <Download className="h-4 w-4" />
                          </button>
                          <button className="p-1.5 text-slate-400 hover:text-slate-800 rounded hover:bg-slate-100" title="More">
                            <MoreVertical className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredDocs.length === 0 && (
                    <tr>
                      <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                        <Folder className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                        <p>No documents found in this folder.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Documents;
