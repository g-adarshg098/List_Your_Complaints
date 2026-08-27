'use client';

import React from 'react';
import { Users, GraduationCap, Mail, Award, BookOpen, UserCheck, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const AssignedTeamsView: React.FC = () => {
  const { teams, faculty } = useApp();

  return (
    <div className="space-y-8">
      {/* Student Teams Section */}
      <div className="space-y-4">
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              <span>Assigned University Student Teams</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Active student research teams allocated from University Collaboration technical proposals.
            </p>
          </div>
          <span className="text-xs px-3 py-1 rounded-lg bg-blue-500/10 text-blue-300 font-bold border border-blue-500/20">
            {teams.length} Teams Active
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {teams.map((team) => (
            <div
              key={team.id}
              className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4 text-slate-100 hover:border-slate-700 transition-all"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">{team.name}</h3>
                    <p className="text-xs text-slate-400">
                      {team.university} • <span className="text-slate-300">{team.department}</span>
                    </p>
                  </div>
                </div>

                <span className="text-[10px] uppercase font-bold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  Lead: {team.leadStudent}
                </span>
              </div>

              {/* Members Roster */}
              <div className="space-y-2 text-xs">
                <span className="text-[10px] uppercase font-bold text-slate-400">Team Members:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {team.members.map((member) => (
                    <div
                      key={member.id}
                      className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start gap-2.5"
                    >
                      <div className="w-6 h-6 rounded-full bg-slate-800 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0">
                        {member.name[0]}
                      </div>
                      <div className="truncate">
                        <p className="font-semibold text-slate-200 truncate">{member.name}</p>
                        <p className="text-[11px] text-blue-400 truncate">{member.role}</p>
                        <p className="text-[10px] text-slate-500 font-mono truncate">{member.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Faculty Mentors Section */}
      <div className="space-y-4">
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-400" />
              <span>Assigned Faculty Mentors</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Department professors responsible for technical supervision and baseline milestone review.
            </p>
          </div>
          <span className="text-xs px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 font-bold border border-indigo-500/20">
            {faculty.length} Faculty Mentors
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {faculty.map((fac) => (
            <div
              key={fac.id}
              className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 text-slate-100 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">{fac.name}</h3>
                  <p className="text-[11px] text-indigo-400 font-medium">{fac.designation}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{fac.university}</p>
                </div>
              </div>

              <div className="space-y-1.5 text-xs pt-2 border-t border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-500">Specializations:</span>
                <div className="flex flex-wrap gap-1">
                  {fac.specialization.map((spec, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
