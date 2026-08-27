'use client';

// ==============================================================================
// DiscussionThread Component - Citizen-University-Official Clarification Dialogue
// ==============================================================================

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CommentItem } from '@/lib/types';
import { 
  MessageSquare, 
  Send, 
  User, 
  Building2, 
  GraduationCap, 
  ShieldCheck, 
  Briefcase, 
  CheckCircle2 
} from 'lucide-react';

interface DiscussionThreadProps {
  challengeId: string;
}

export default function DiscussionThread({ challengeId }: DiscussionThreadProps) {
  const { lang } = useLanguage();
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [newText, setNewText] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState<CommentItem['authorRole']>('citizen_submitter');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchComments = async () => {
    try {
      const res = await fetch(`/api/challenges/${challengeId}/comments`);
      const json = await res.json();
      if (json.success && json.data) {
        setComments(json.data);
      }
    } catch (e) {
      console.error('Failed to load comments', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [challengeId]);

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/challenges/${challengeId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName: authorName.trim() || 'Local Resident',
          authorRole,
          text: newText.trim()
        })
      });
      const json = await res.json();
      if (json.success && json.data) {
        setComments((prev) => [...prev, json.data]);
        setNewText('');
      }
    } catch (e) {
      console.error('Failed to post comment', e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getRoleBadge = (role: CommentItem['authorRole'], isOfficial?: boolean) => {
    switch (role) {
      case 'university_faculty':
        return {
          label: 'University Faculty Lead',
          color: 'bg-purple-100 text-purple-900 border-purple-200',
          icon: GraduationCap
        };
      case 'student_innovator':
        return {
          label: 'Student Innovator',
          color: 'bg-blue-100 text-blue-900 border-blue-200',
          icon: GraduationCap
        };
      case 'industry_mentor':
        return {
          label: 'Industry CSR Partner',
          color: 'bg-amber-100 text-amber-900 border-amber-200',
          icon: Briefcase
        };
      case 'govt_official':
        return {
          label: 'Govt Department Officer',
          color: 'bg-rose-100 text-rose-900 border-rose-200',
          icon: ShieldCheck
        };
      default:
        return {
          label: 'Citizen / Community',
          color: 'bg-emerald-100 text-emerald-900 border-emerald-200',
          icon: User
        };
    }
  };

  const formatTime = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return '';
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              {lang === 'hi' ? 'स्पष्टीकरण एवं जमीनी संवाद सूत्र' : 'Clarifications & Field Dialogue'}
            </h3>
            <p className="text-xs text-slate-600">
              {lang === 'hi'
                ? 'नागरिकों, शोधकर्ताओं एवं अधिकारियों के बीच सीधा संवाद'
                : 'Real-time discussion between citizens, faculty mentors, and project teams.'}
            </p>
          </div>
        </div>

        <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
          {comments.length} {lang === 'hi' ? 'टिप्पणियां' : 'messages'}
        </span>
      </div>

      {/* Messages Feed */}
      <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
        {comments.length > 0 ? (
          comments.map((comm) => {
            const badge = getRoleBadge(comm.authorRole, comm.isOfficialClarification);
            const Icon = badge.icon;

            return (
              <div
                key={comm.id}
                className={`p-4 rounded-2xl border text-xs space-y-2 ${
                  comm.isOfficialClarification
                    ? 'bg-purple-50/70 border-purple-200'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{comm.authorName}</span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${badge.color}`}
                    >
                      <Icon className="w-3 h-3" />
                      <span>{badge.label}</span>
                    </span>
                    {comm.authorOrg && (
                      <span className="text-[11px] text-slate-600 font-medium hidden sm:inline">
                        • {comm.authorOrg}
                      </span>
                    )}
                  </div>

                  <span className="text-[11px] text-slate-600 font-mono">
                    {formatTime(comm.createdAt)}
                  </span>
                </div>

                <p className="text-slate-800 leading-relaxed text-xs">
                  {comm.text}
                </p>
              </div>
            );
          })
        ) : (
          <div className="text-center py-8 text-slate-600 text-xs italic">
            {lang === 'hi'
              ? 'अभी कोई टिप्पणी नहीं है। पहली टिप्पणी लिखकर चर्चा शुरू करें।'
              : 'No clarification messages yet. Start the dialogue below.'}
          </div>
        )}
      </div>

      {/* Post a Message Form */}
      <form onSubmit={handlePostComment} className="pt-4 border-t border-slate-100 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder={lang === 'hi' ? 'आपका नाम (Your Name)' : 'Your Name'}
            className="px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
          />

          <select
            value={authorRole}
            onChange={(e) => setAuthorRole(e.target.value as any)}
            className="px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium text-slate-800"
          >
            <option value="citizen_submitter">Citizen Submitter / Resident</option>
            <option value="community_member">Panchayat / Community Member</option>
            <option value="university_faculty">University Faculty / Researcher</option>
            <option value="student_innovator">Student Project Team Member</option>
            <option value="govt_official">Government Field Officer</option>
          </select>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder={
              lang === 'hi'
                ? 'साइट निरीक्षण या समस्या के संबंध में प्रश्न / स्पष्टीकरण लिखें...'
                : 'Write a clarification, request site visit details, or provide updates...'
            }
            className="grow px-4 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:bg-white"
          />

          <button
            type="submit"
            disabled={isSubmitting || !newText.trim()}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 rounded-xl shadow-xs transition-all shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'भेजें' : 'Send'}</span>
          </button>
        </div>
      </form>

    </div>
  );
}
