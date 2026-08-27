'use client';

import React, { useState } from 'react';
import {
  FileCheck2,
  CheckCircle2,
  Clock,
  GraduationCap,
  Building2,
  Plus,
  ArrowRight,
  Download,
  Percent,
} from 'lucide-react';
import { Project, DeliverableStatus, Deliverable } from '@/types';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/lib/utils';

interface Props {
  project: Project;
}

export const DeliverablesPanel: React.FC<Props> = ({ project }) => {
  const { addDeliverable, updateDeliverable, currentRole } = useApp();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [assignedTeam, setAssignedTeam] = useState(project.studentTeamName);
  const [dueDate, setDueDate] = useState(
    new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    addDeliverable(project.id, {
      name,
      description,
      assignedTeam,
      dueDate,
      status: 'pending',
      completionPercentage: 0,
      facultyApproval: 'pending',
      industryApproval: 'pending',
    });

    setName('');
    setDescription('');
    setIsCreateOpen(false);
  };

  const handleUpdateStatus = (delId: string, status: DeliverableStatus, pct: number) => {
    updateDeliverable(project.id, delId, {
      status,
      completionPercentage: pct,
      facultyApproval: pct === 100 ? 'approved' : 'pending',
    });
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between shadow-xl">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-blue-400" />
            <span>Project Deliverables & Submission Checkpoints</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Tracking individual deliverable milestones, assigned team sub-tasks, and approval signoffs.
          </p>
        </div>

        <button
          onClick={() => setIsCreateOpen(!isCreateOpen)}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-600/30 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Deliverable</span>
        </button>
      </div>

      {/* Create Modal Form */}
      {isCreateOpen && (
        <form
          onSubmit={handleCreate}
          className="p-6 rounded-2xl bg-slate-900 border border-blue-500/40 space-y-4 shadow-2xl text-xs"
        >
          <h3 className="text-sm font-bold text-white">Define New Project Deliverable</h3>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Deliverable Name:
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Firmware Flashing Guide & API Documentation"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Description:
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                Assigned Team:
              </label>
              <input
                type="text"
                value={assignedTeam}
                onChange={(e) => setAssignedTeam(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">Due Date:</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
                required
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsCreateOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-md shadow-blue-600/30"
            >
              Add Deliverable
            </button>
          </div>
        </form>
      )}

      {/* Deliverables List */}
      <div className="space-y-4">
        {project.deliverables.map((del) => (
          <div
            key={del.id}
            className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 hover:border-slate-700 transition-all text-xs"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
              <div>
                <h3 className="font-bold text-white text-sm">{del.name}</h3>
                <p className="text-slate-400 text-[11px]">Assigned to: {del.assignedTeam}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                  {del.completionPercentage}% Complete
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    del.status === 'approved'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : del.status === 'in_progress'
                      ? 'bg-blue-500/20 text-blue-300'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {del.status}
                </span>
              </div>
            </div>

            <p className="text-slate-300">{del.description}</p>

            {/* Approvals & Actions */}
            <div className="pt-2 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-4 text-[11px]">
                <span className="flex items-center gap-1 text-slate-400">
                  <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                  Faculty: <strong className="text-slate-200">{del.facultyApproval.toUpperCase()}</strong>
                </span>
                <span className="flex items-center gap-1 text-slate-400">
                  <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                  Industry: <strong className="text-slate-200">{del.industryApproval.toUpperCase()}</strong>
                </span>
              </div>

              {/* Progress Slider / Update */}
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  onClick={() => handleUpdateStatus(del.id, 'in_progress', 50)}
                  className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]"
                >
                  Set 50%
                </button>
                <button
                  onClick={() => handleUpdateStatus(del.id, 'approved', 100)}
                  className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] shadow-sm"
                >
                  Mark 100% & Approved
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
