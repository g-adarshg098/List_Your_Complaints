'use client';

// ==============================================================================
// Step 3: Multimedia Evidence & Audio Voice Recording
// ==============================================================================

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ChallengeSubmissionInput, Attachment } from '@/lib/types';
import VoiceRecorder from '@/components/audio/VoiceRecorder';
import { 
  Camera, 
  Video, 
  FileText, 
  UploadCloud, 
  Trash2, 
  CheckCircle, 
  Image as ImageIcon,
  Link as LinkIcon
} from 'lucide-react';

interface Step3Props {
  formData: ChallengeSubmissionInput;
  onChange: (fields: Partial<ChallengeSubmissionInput>) => void;
}

export default function Step3Multimedia({ formData, onChange }: Step3Props) {
  const { lang } = useLanguage();
  const [videoUrlInput, setVideoUrlInput] = useState('');

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newAttachments: Attachment[] = [];

    Array.from(files).forEach((file) => {
      const url = URL.createObjectURL(file);
      newAttachments.push({
        id: `att_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        type: 'image',
        fileName: file.name,
        url,
        sizeBytes: file.size,
        mimeType: file.type,
        isPrimary: formData.attachments.filter((a) => a.type === 'image').length === 0
      });
    });

    onChange({ attachments: [...formData.attachments, ...newAttachments] });
  };

  const handleDocumentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newDocs: Attachment[] = [];

    Array.from(files).forEach((file) => {
      const url = URL.createObjectURL(file);
      newDocs.push({
        id: `doc_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        type: 'document',
        fileName: file.name,
        url,
        sizeBytes: file.size,
        mimeType: file.type
      });
    });

    onChange({ attachments: [...formData.attachments, ...newDocs] });
  };

  const handleAddVideoUrl = () => {
    if (!videoUrlInput.trim()) return;

    const videoAttachment: Attachment = {
      id: `vid_${Date.now()}`,
      type: 'video',
      fileName: 'YouTube / Video Link Evidence',
      url: videoUrlInput.trim(),
      mimeType: 'video/external'
    };

    onChange({ attachments: [...formData.attachments, videoAttachment] });
    setVideoUrlInput('');
  };

  const handleAudioRecorded = (audioAttachment: Attachment) => {
    // Remove existing audio attachment if any, then append
    const filtered = formData.attachments.filter((a) => a.type !== 'audio');
    onChange({ attachments: [...filtered, audioAttachment] });
  };

  const handleAudioRemoved = () => {
    const filtered = formData.attachments.filter((a) => a.type !== 'audio');
    onChange({ attachments: filtered });
  };

  const removeAttachment = (id: string) => {
    const filtered = formData.attachments.filter((a) => a.id !== id);
    onChange({ attachments: filtered });
  };

  const existingVoiceNote = formData.attachments.find((a) => a.type === 'audio');
  const photos = formData.attachments.filter((a) => a.type === 'image');
  const videos = formData.attachments.filter((a) => a.type === 'video');
  const documents = formData.attachments.filter((a) => a.type === 'document');

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. Voice Note Recorder */}
      <div className="space-y-2">
        <VoiceRecorder
          onAudioRecorded={handleAudioRecorded}
          existingAudio={existingVoiceNote}
          onAudioRemoved={handleAudioRemoved}
        />
      </div>

      {/* 2. Photo Evidence Upload */}
      <div className="space-y-3">
        <label className="block text-sm font-bold text-slate-900">
          {lang === 'hi' ? 'तस्वीरें / फोटो साक्ष्य (Photos Evidence)' : 'Photographic Evidence'}
        </label>
        <p className="text-xs text-slate-600">
          {lang === 'hi'
            ? 'समस्या स्थल की स्पष्ट तस्वीरें अपलोड करें (जैसे: सूखा कुआं, क्षतिग्रस्त पुलिया, फसल की स्थिति)'
            : 'Upload clear photos showing the current condition on the ground (PNG, JPG, WebP up to 10MB).'}
        </p>

        {/* Dropzone */}
        <div className="border-2 border-dashed border-emerald-300 bg-emerald-50/40 hover:bg-emerald-50/80 rounded-2xl p-6 text-center transition-colors cursor-pointer relative">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotoUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center justify-center space-y-2 pointer-events-none">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-xs">
              <Camera className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-800">
              {lang === 'hi' ? 'फोटो अपलोड करने के लिए यहां क्लिक करें' : 'Click or Drag photos to upload'}
            </p>
            <p className="text-xs text-slate-600">
              {lang === 'hi' ? 'मोबाइल कैमरा से सीधे फोटो ले सकते हैं' : 'Supports multiple images directly from phone camera'}
            </p>
          </div>
        </div>

        {/* Photo Previews */}
        {photos.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-2">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="relative rounded-xl overflow-hidden border border-slate-200 group bg-slate-100 aspect-video shadow-xs"
              >
                <img
                  src={photo.url}
                  alt={photo.fileName}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeAttachment(photo.id)}
                  className="absolute top-1.5 right-1.5 p-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg opacity-90 group-hover:opacity-100 transition-opacity"
                  title="Remove image"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <span className="absolute bottom-1 left-1.5 text-[10px] bg-slate-900/80 text-white px-1.5 py-0.5 rounded truncate max-w-[80%]">
                  {photo.fileName}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. Video Link or Upload */}
      <div className="space-y-3">
        <label className="block text-sm font-bold text-slate-900">
          {lang === 'hi' ? 'वीडियो साक्ष्य (Video Link / Recording)' : 'Video Evidence (Optional)'}
        </label>
        <div className="flex gap-2">
          <div className="relative grow">
            <input
              type="url"
              value={videoUrlInput}
              onChange={(e) => setVideoUrlInput(e.target.value)}
              placeholder="https://youtube.com/... or Google Drive video link"
              className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            />
            <LinkIcon className="w-4 h-4 text-slate-600 absolute left-3 top-3" />
          </div>
          <button
            type="button"
            onClick={handleAddVideoUrl}
            className="px-4 py-2.5 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl border border-slate-300 transition-colors shrink-0"
          >
            {lang === 'hi' ? 'लिंक जोड़ें' : 'Attach Link'}
          </button>
        </div>

        {videos.length > 0 && (
          <div className="space-y-2 pt-1">
            {videos.map((v) => (
              <div
                key={v.id}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
              >
                <div className="flex items-center gap-2 truncate pr-2">
                  <Video className="w-4 h-4 text-purple-600 shrink-0" />
                  <span className="font-semibold text-slate-800 truncate">{v.url}</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeAttachment(v.id)}
                  className="text-rose-600 hover:text-rose-800 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. Supporting Documents (PDF, Reports, Lab Tests) */}
      <div className="space-y-3">
        <label className="block text-sm font-bold text-slate-900">
          {lang === 'hi' ? 'दस्तावेज / लैब टेस्ट रिपोर्ट / पत्र (Documents & Reports)' : 'Supporting Documents (PDF / Reports)'}
        </label>
        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl cursor-pointer shadow-xs transition-colors">
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>{lang === 'hi' ? 'दस्तावेज चुनें (PDF, DOC)' : 'Choose Files (PDF, DOC)'}</span>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.xls,.xlsx"
              multiple
              onChange={handleDocumentUpload}
              className="hidden"
            />
          </label>
          <span className="text-xs text-slate-600">
            {lang === 'hi' ? 'उदा: पानी जांच रिपोर्ट, ग्राम सभा प्रस्ताव' : 'e.g. Water test report, Gram Sabha resolution'}
          </span>
        </div>

        {documents.length > 0 && (
          <div className="space-y-2 pt-1">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
              >
                <div className="flex items-center gap-2 truncate pr-2">
                  <FileText className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-medium text-slate-800 truncate">{doc.fileName}</span>
                  {doc.sizeBytes && (
                    <span className="text-[10px] text-slate-600 bg-slate-200 px-1.5 py-0.5 rounded">
                      {(doc.sizeBytes / 1024).toFixed(0)} KB
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeAttachment(doc.id)}
                  className="text-rose-600 hover:text-rose-800 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
