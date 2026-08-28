import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { ProblemProofAttachment } from '../../types';

export const SubmitChallenge: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addChallenge } = useData();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Water & Sanitation');
  const [priority, setPriority] = useState<'CRITICAL' | 'HIGH' | 'MEDIUM'>('HIGH');
  const [district, setDistrict] = useState(user?.department || '');
  const [affectedPopulation, setAffectedPopulation] = useState('');
  const [description, setDescription] = useState('');
  const [desiredOutcome, setDesiredOutcome] = useState('');
  const [notification, setNotification] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // File Proof State
  const [proofAttachment, setProofAttachment] = useState<ProblemProofAttachment | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB limit

  const handleProcessFile = (file: File) => {
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');

    if (!isImage && !isVideo) {
      alert('Please upload a valid image (PNG, JPG, WEBP) or video (MP4, WEBM, MOV) file as proof.');
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      alert('Proof files must be 50 MB or smaller.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setProofAttachment({
        name: file.name,
        type: isImage ? 'image' : 'video',
        size: formatFileSize(file.size),
        dataUrl: e.target?.result as string,
        uploadedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleProcessFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleRemoveAttachment = () => {
    setProofAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    setIsSubmitting(true);

    const newChallenge = addChallenge({
      title,
      description,
      category,
      priority,
      citizenOrigin: `${user?.organizationName || 'Civil Society Forum'}${district ? ', ' + district : ''}`,
      district,
      affectedPopulation,
      desiredOutcome,
      submittedBy: user?.id,
      proofAttachment: proofAttachment || undefined,
    });

    setTimeout(() => {
      setNotification(`Civic Problem Statement recorded under statutory protocol ${newChallenge.trackingNumber}. Dispatched to AI Triage Queue.`);
      setIsSubmitting(false);
      setTimeout(() => {
        navigate('/citizen/home');
      }, 1500);
    }, 400);
  };

  const civicBodyDisplay = user?.organizationName || 'Civil Society Forum';

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="border-b border-[rgba(58,92,53,0.15)] pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-[rgba(58,92,53,0.15)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff8262]" />
            <span className="font-mono text-xs text-[#2C3B28] uppercase font-semibold tracking-wider">
              Public Problem Intake • {civicBodyDisplay}
            </span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl text-[#1A2614] font-extrabold tracking-tight">
            File Civic <span className="finanex-gradient-text">Problem Statement</span>
          </h2>
          <p className="font-sans text-[#2C3B28] text-sm max-w-2xl leading-relaxed">
            Submit an unaddressed societal or municipal challenge with photographic or video evidence. Your filing will undergo automated AI duplicate screening and triage for multi-university R&D matching.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/citizen/home')}
          className="finanex-button-secondary text-xs font-mono py-2 px-4 cursor-pointer"
        >
          ← Back to Citizen Home
        </button>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-[#10b981]/15 border border-[#10b981]/40 text-[#10b981] font-mono text-xs flex items-center justify-between shadow-[0_0_20px_rgba(16,185,129,0.2)]">
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">check_circle</span>
            {notification}
          </span>
        </div>
      )}

      {/* Structured Intake Form */}
      <form onSubmit={handleSubmit} className="rounded-2xl ss-card p-6 md:p-8 space-y-6 shadow-[0_4px_20px_rgba(45,74,45,0.1)]">
        <div className="border-b border-[rgba(58,92,53,0.15)] pb-4">
          <h3 className="font-sans text-xl text-[#1A2614] font-bold tracking-tight">
            Statutory Problem Definition Form
          </h3>
          <p className="text-xs text-[#6B7B5E] mt-1">
            Filing Representative: <strong className="text-[#1A2614]">{user?.name || 'Citizen Delegate'}</strong> ({civicBodyDisplay})
          </p>
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
            Challenge Problem Title *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Decentralized Fluoride Filtration for High-Salinity Drinking Wells"
            className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#cf55fe] focus:shadow-[0_0_15px_rgba(207,85,254,0.2)] transition-all"
          />
        </div>

        {/* Category & Priority */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
              Domain Sector *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all cursor-pointer"
            >
              <option value="Water & Sanitation">Water & Sanitation</option>
              <option value="Civic Healthcare">Civic Healthcare & Diagnostics</option>
              <option value="Urban Ecology">Urban Ecology & Waste Recovery</option>
              <option value="Clean Energy">Clean Energy & Micro-Grids</option>
              <option value="AgriTech & Food">AgriTech & Food Storage</option>
              <option value="Urban Resilience">Urban Infrastructure & Heat Resilience</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
              Urgency & Severity Level *
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as 'CRITICAL' | 'HIGH' | 'MEDIUM')}
              className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all cursor-pointer"
            >
              <option value="CRITICAL">Critical (Immediate hazard / municipal emergency)</option>
              <option value="HIGH">High (Substantial municipal bottleneck)</option>
              <option value="MEDIUM">Medium (Long-term civic optimization)</option>
            </select>
          </div>
        </div>

        {/* Geographic Ward & Impact Demographics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
              Geographic Region / District / Ward *
            </label>
            <input
              type="text"
              required
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder="e.g. Ward 12, South Canal Basin, District 4"
              className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
              Estimated Demographic / Population Impacted
            </label>
            <input
              type="text"
              value={affectedPopulation}
              onChange={(e) => setAffectedPopulation(e.target.value)}
              placeholder="e.g. ~4,500 residents across 3 villages"
              className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
            />
          </div>
        </div>

        {/* Detailed Description */}
        <div className="space-y-1.5">
          <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
            Detailed Problem Statement & Lived Context *
          </label>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the problem, current ineffective workarounds, and why current commercial solutions have failed..."
            className="w-full bg-[#030712] border border-white/15 rounded-2xl p-4 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
          />
        </div>

        {/* Desired Outcome */}
        <div className="space-y-1.5">
          <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
            Desired Practical Outcome / Performance Target
          </label>
          <input
            type="text"
            value={desiredOutcome}
            onChange={(e) => setDesiredOutcome(e.target.value)}
            placeholder="e.g. A low-cost (<$15/unit) passive gravity filter that reduces fluoride below 1.0 ppm without grid power."
            className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
          />
        </div>

        {/* FILE UPLOAD: Proof of Problem (Image / Video) */}
        <div className="space-y-2 pt-2 border-t border-[rgba(58,92,53,0.15)]">
          <div className="flex justify-between items-center">
            <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#cf55fe] text-base">attach_file</span>
              <span>Upload Proof of Problem (Image / Video)</span>
            </label>
            <span className="font-mono text-[11px] text-[#6B7B5E]">
              Supports PNG, JPG, MP4, WEBM, MOV (Max 50MB)
            </span>
          </div>

          {/* Hidden File Input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*,video/*"
            className="hidden"
          />

          {!proofAttachment ? (
            /* Upload Drop Area */
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-3xl p-6 text-center cursor-pointer transition-all duration-300 group ${
                isDragging
                  ? 'border-[#cf55fe] bg-[#cf55fe]/10 scale-[0.99]'
                  : 'border-white/15 bg-white/[0.02] hover:border-[#cf55fe]/50 hover:bg-white/[0.04]'
              }`}
            >
              <div className="flex flex-col items-center justify-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#ff8262]/20 via-[#cf55fe]/20 to-[#43aeff]/20 border border-[rgba(58,92,53,0.15)] flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(207,85,254,0.2)]">
                  <span className="material-symbols-outlined text-2xl text-[#cf55fe]">
                    cloud_upload
                  </span>
                </div>
                <div>
                  <p className="font-sans text-sm font-bold text-white group-hover:text-[#cf55fe] transition-colors">
                    Click to browse or drag & drop proof media
                  </p>
                  <p className="font-sans text-xs text-[#6B7B5E] mt-1">
                    Upload real-world photos or video evidence showcasing ground reality, water discoloration, structural damage, etc.
                  </p>
                </div>
                <div className="flex items-center gap-3 font-mono text-[11px] text-[#6B7B5E] pt-1">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm text-[#43aeff]">image</span>
                    Photos (JPG, PNG)
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm text-[#ff8262]">videocam</span>
                    Videos (MP4, MOV)
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Uploaded Attachment Card & Live Preview */
            <div className="rounded-3xl border border-white/15 bg-[#030712]/90 p-5 space-y-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)] animate-fade-in">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[rgba(58,92,53,0.15)] pb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                    proofAttachment.type === 'video'
                      ? 'bg-[#ff8262]/20 border border-[#ff8262]/40 text-[#ff8262]'
                      : 'bg-[#43aeff]/20 border border-[#43aeff]/40 text-[#43aeff]'
                  }`}>
                    <span className="material-symbols-outlined text-xl">
                      {proofAttachment.type === 'video' ? 'videocam' : 'image'}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-sans font-bold text-sm text-white truncate max-w-xs sm:max-w-md">
                        {proofAttachment.name}
                      </span>
                      <span className={`font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${
                        proofAttachment.type === 'video'
                          ? 'bg-[#ff8262]/10 border-[#ff8262]/30 text-[#ff8262]'
                          : 'bg-[#43aeff]/10 border-[#43aeff]/30 text-[#43aeff]'
                      }`}>
                        {proofAttachment.type} proof
                      </span>
                    </div>
                    <p className="font-mono text-xs text-[#6B7B5E] mt-0.5">
                      Size: {proofAttachment.size} • Uploaded at {proofAttachment.uploadedAt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="finanex-button-secondary text-xs font-mono py-1.5 px-3 cursor-pointer"
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveAttachment}
                    className="p-1.5 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer"
                    title="Remove Attachment"
                  >
                    <span className="material-symbols-outlined text-base">delete</span>
                  </button>
                </div>
              </div>

              {/* Media Preview Player / Image */}
              <div className="rounded-2xl overflow-hidden border border-[rgba(58,92,53,0.15)] bg-black/40 flex items-center justify-center max-h-[300px]">
                {proofAttachment.type === 'image' && proofAttachment.dataUrl && (
                  <img
                    src={proofAttachment.dataUrl}
                    alt={proofAttachment.name}
                    className="w-full max-h-[300px] object-contain"
                  />
                )}
                {proofAttachment.type === 'video' && proofAttachment.dataUrl && (
                  <video
                    src={proofAttachment.dataUrl}
                    controls
                    className="w-full max-h-[300px] rounded-2xl"
                  >
                    Your browser does not support the video element.
                  </video>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-[rgba(58,92,53,0.15)] flex justify-end gap-3 font-mono text-xs">
          <button
            type="button"
            onClick={() => navigate('/citizen/home')}
            className="finanex-button-secondary py-2.5 px-5 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="finanex-button-primary py-2.5 px-6 font-bold uppercase tracking-wider cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">send</span>
            <span>{isSubmitting ? 'COMMITTING FILING...' : 'COMMIT FILING TO NATIONAL REGISTRY'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
