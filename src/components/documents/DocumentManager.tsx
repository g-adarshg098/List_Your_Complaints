'use client';

import React, { useState } from 'react';
import {
  FileText,
  Upload,
  Download,
  Filter,
  CheckCircle2,
  Clock,
  Sparkles,
  Search,
  FileCode,
  FileCheck,
  FolderOpen,
} from 'lucide-react';
import { Project, DocumentCategory, ProjectDocument } from '@/types';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/lib/utils';

interface Props {
  project: Project;
}

export const DocumentManager: React.FC<Props> = ({ project }) => {
  const { addDocument, currentUser } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [fileName, setFileName] = useState('');
  const [category, setCategory] = useState<DocumentCategory>('technical_report');
  const [version, setVersion] = useState('v1.0');

  const categories: { id: string; label: string }[] = [
    { id: 'all', label: 'All Files' },
    { id: 'technical_proposal', label: 'Technical Proposal' },
    { id: 'project_baseline', label: 'Project Baseline' },
    { id: 'design_document', label: 'Design Document' },
    { id: 'technical_report', label: 'Technical Report' },
    { id: 'test_report', label: 'Test Report' },
    { id: 'industry_feedback', label: 'Industry Feedback' },
    { id: 'pilot_report', label: 'Pilot Report' },
    { id: 'final_report', label: 'Final Report' },
    { id: 'ip_documents', label: 'IP Documents' },
  ];

  const filteredDocs = project.documents.filter((doc) => {
    if (selectedCategory === 'all') return true;
    return doc.category === selectedCategory;
  });

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName) return;

    addDocument(project.id, {
      fileName: fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`,
      version,
      uploadedBy: currentUser.name,
      uploadedByRole: currentUser.title,
      uploadDate: new Date().toISOString(),
      category,
      fileSizeBytes: Math.floor(Math.random() * 4000000) + 500000,
      fileType: 'application/pdf',
      downloadUrl: `/storage/docs/${fileName}.pdf`,
      status: 'active',
    });

    setFileName('');
    setIsUploadOpen(false);
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* Top Header */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-blue-400" />
              <span>Project Documents & Storage Vault</span>
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
              Supabase Storage
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Categorized document repository with version control, checksum verification, and RBAC downloads.
          </p>
        </div>

        <button
          onClick={() => setIsUploadOpen(!isUploadOpen)}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-600/30 transition-colors cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Upload Modal */}
      {isUploadOpen && (
        <form
          onSubmit={handleUpload}
          className="p-6 rounded-2xl bg-slate-900 border border-blue-500/40 space-y-4 shadow-2xl text-xs"
        >
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Upload className="w-4 h-4 text-blue-400" />
            <span>Upload Document to Supabase Storage Bucket</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                Document File Name:
              </label>
              <input
                type="text"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                placeholder="e.g. Field_Pilot_Stress_Report_v2"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                Category Bucket:
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as DocumentCategory)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              >
                {categories.filter((c) => c.id !== 'all').map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                Version Tag:
              </label>
              <input
                type="text"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                placeholder="v1.0"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                Uploader Role:
              </label>
              <input
                type="text"
                value={`${currentUser.name} (${currentUser.title})`}
                disabled
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl p-2.5 text-slate-400 font-mono cursor-not-allowed"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsUploadOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-md shadow-blue-600/30 cursor-pointer"
            >
              Confirm Upload
            </button>
          </div>
        </form>
      )}

      {/* Category Pills Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Documents Table */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              <th className="pb-3 pl-2">Document Name</th>
              <th className="pb-3">Category</th>
              <th className="pb-3">Version</th>
              <th className="pb-3">Uploaded By</th>
              <th className="pb-3">Date</th>
              <th className="pb-3">Size</th>
              <th className="pb-3">Status</th>
              <th className="pb-3 text-right pr-2">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filteredDocs.map((doc) => (
              <tr key={doc.id} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-3 pl-2 font-semibold text-slate-200 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-400 shrink-0" />
                  <span className="truncate max-w-[220px]">{doc.fileName}</span>
                </td>
                <td className="py-3">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                    {doc.category.replace(/_/g, ' ').toUpperCase()}
                  </span>
                </td>
                <td className="py-3 font-mono text-blue-400">{doc.version}</td>
                <td className="py-3 text-slate-300 truncate max-w-[150px]">
                  <div>{doc.uploadedBy}</div>
                  <div className="text-[10px] text-slate-500">{doc.uploadedByRole}</div>
                </td>
                <td className="py-3 text-slate-400 font-mono text-[11px]">{formatDate(doc.uploadDate)}</td>
                <td className="py-3 text-slate-500 font-mono text-[11px]">
                  {(doc.fileSizeBytes / (1024 * 1024)).toFixed(2)} MB
                </td>
                <td className="py-3">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {doc.status}
                  </span>
                </td>
                <td className="py-3 text-right pr-2">
                  <button
                    onClick={() => alert(`Simulated downloading ${doc.fileName} from Supabase Storage bucket`)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 hover:text-white transition-colors cursor-pointer"
                    title="Download Document"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
