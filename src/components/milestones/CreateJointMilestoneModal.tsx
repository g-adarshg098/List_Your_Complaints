'use client';

import React, { useState } from 'react';
import { X, Handshake, Building2, GraduationCap, ArrowRight } from 'lucide-react';
import { Project } from '@/types';
import { useApp } from '@/context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
}

export const CreateJointMilestoneModal: React.FC<Props> = ({
  isOpen,
  onClose,
  project,
}) => {
  const { createJointMilestone } = useApp();
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>(
    project.milestones[0]?.id || ''
  );
  const [title, setTitle] = useState('');
  const [universityResponsibility, setUniversityResponsibility] = useState(
    'Develop prototype and conduct baseline laboratory verification.'
  );
  const [industryResponsibility, setIndustryResponsibility] = useState(
    'Provide technical feedback, field test rig access, and validation criteria.'
  );
  const [deliverable, setDeliverable] = useState('Joint Field Validation Dossier');
  const [dueDate, setDueDate] = useState(
    new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [fundingStageName, setFundingStageName] = useState('Pilot Completion (25%)');
  const [industryApprovalRequired, setIndustryApprovalRequired] = useState(true);
  const [facultyApprovalRequired, setFacultyApprovalRequired] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMilestoneId) return;

    createJointMilestone(project.id, {
      milestoneId: selectedMilestoneId,
      title: title || `Joint Collaboration with ${project.industryPartnerName}`,
      universityResponsibility,
      industryResponsibility,
      deliverable,
      dueDate,
      fundingStageName,
      industryApprovalRequired,
      facultyApprovalRequired,
      status: 'not_started',
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl text-slate-100">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
              <Handshake className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Create Joint Industry Milestone</h3>
              <p className="text-[11px] text-slate-400">
                Cross-organizational task matrix with {project.industryPartnerName || 'Industry Partner'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Select Associated Milestone:
            </label>
            <select
              value={selectedMilestoneId}
              onChange={(e) => setSelectedMilestoneId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              required
            >
              {project.milestones.map((m) => (
                <option key={m.id} value={m.id}>
                  M{m.milestoneNumber}: {m.name} ({m.percentageWeight}%)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Joint Milestone Title:
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Field Trial Validation & Acoustic Stress Testing"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase text-emerald-400 mb-1 flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5" />
                University Responsibility:
              </label>
              <textarea
                value={universityResponsibility}
                onChange={(e) => setUniversityResponsibility(e.target.value)}
                rows={3}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-indigo-400 mb-1 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" />
                Industry Responsibility:
              </label>
              <textarea
                value={industryResponsibility}
                onChange={(e) => setIndustryResponsibility(e.target.value)}
                rows={3}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                Committed Joint Deliverable:
              </label>
              <input
                type="text"
                value={deliverable}
                onChange={(e) => setDeliverable(e.target.value)}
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

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                Linked Funding Stage:
              </label>
              <input
                type="text"
                value={fundingStageName}
                onChange={(e) => setFundingStageName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white font-mono"
              />
            </div>
            <div className="flex flex-col justify-end space-y-1.5">
              <label className="flex items-center gap-2 text-slate-300">
                <input
                  type="checkbox"
                  checked={industryApprovalRequired}
                  onChange={(e) => setIndustryApprovalRequired(e.target.checked)}
                  className="rounded border-slate-700"
                />
                <span>Industry Approval Gate</span>
              </label>
              <label className="flex items-center gap-2 text-slate-300">
                <input
                  type="checkbox"
                  checked={facultyApprovalRequired}
                  onChange={(e) => setFacultyApprovalRequired(e.target.checked)}
                  className="rounded border-slate-700"
                />
                <span>Faculty Approval Gate</span>
              </label>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-500 flex items-center gap-1.5 shadow-md shadow-indigo-600/30"
            >
              <span>Create Joint Milestone</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
