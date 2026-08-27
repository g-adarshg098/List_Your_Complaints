'use client';

// ==============================================================================
// VoiceRecorder Component - In-Browser Audio Evidence for Vernacular Citizens
// ==============================================================================

import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Mic, Square, Play, Pause, Trash2, Volume2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Attachment } from '@/lib/types';

interface VoiceRecorderProps {
  onAudioRecorded: (attachment: Attachment) => void;
  existingAudio?: Attachment;
  onAudioRemoved?: () => void;
}

export default function VoiceRecorder({
  onAudioRecorded,
  existingAudio,
  onAudioRemoved
}: VoiceRecorderProps) {
  const { lang } = useLanguage();
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(existingAudio?.url || null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [permissionError, setPermissionError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startRecording = async () => {
    setPermissionError(null);
    audioChunksRef.current = [];

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setPermissionError('Microphone not supported on this browser.');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);

        const attachment: Attachment = {
          id: `audio_${Date.now()}`,
          type: 'audio',
          fileName: `voice_note_${new Date().toISOString().slice(0, 10)}.webm`,
          url: url,
          durationSeconds: recordingSeconds,
          mimeType: 'audio/webm'
        };

        onAudioRecorded(attachment);
        
        // Stop all tracks to release mic
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start(250);
      setIsRecording(true);
      setRecordingSeconds(0);

      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } catch (err: any) {
      console.error('Microphone error:', err);
      setPermissionError('Microphone access denied or unavailable. Please enable permissions.');
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const deleteRecording = () => {
    setAudioUrl(null);
    setRecordingSeconds(0);
    setIsPlaying(false);
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
    }
    if (onAudioRemoved) {
      onAudioRemoved();
    }
  };

  const togglePlayback = () => {
    if (!audioPlayerRef.current || !audioUrl) return;
    if (isPlaying) {
      audioPlayerRef.current.pause();
      setIsPlaying(false);
    } else {
      audioPlayerRef.current.play();
      setIsPlaying(true);
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-gradient-to-br from-emerald-50/70 to-teal-50/70 border border-emerald-200/80 rounded-2xl p-5 shadow-xs">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
            <Volume2 className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">
              {lang === 'hi' ? 'बोलकर समस्या रिकॉर्ड करें (Voice Note)' : 'Record Voice Note (Vernacular Audio)'}
            </h4>
            <p className="text-xs text-slate-600">
              {lang === 'hi'
                ? 'यदि लिखना कठिन हो, तो अपनी मातृभाषा (हिन्दी / संथाली / हो / मुंडारी) में समस्या बोलें।'
                : 'Ideal for grassroots citizens who prefer explaining the issue verbally.'}
            </p>
          </div>
        </div>
      </div>

      {permissionError && (
        <div className="mb-3 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{permissionError}</span>
        </div>
      )}

      {/* Recording State Controls */}
      {!audioUrl && (
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
          {!isRecording ? (
            <button
              type="button"
              onClick={startRecording}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-md transition-all active:scale-95"
            >
              <Mic className="w-4 h-4 text-emerald-200 animate-bounce" />
              {lang === 'hi' ? 'रिकॉर्डिंग शुरू करें' : 'Start Recording Voice Note'}
            </button>
          ) : (
            <div className="w-full flex items-center justify-between bg-white border border-rose-200 rounded-xl p-3 shadow-xs">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-rose-600"></span>
                </span>
                <span className="text-xs font-bold text-rose-700 uppercase tracking-wide">
                  {lang === 'hi' ? 'रिकॉर्डिंग चालू है...' : 'Recording Live...'}
                </span>
                <span className="text-sm font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                  {formatTime(recordingSeconds)}
                </span>
              </div>

              <button
                type="button"
                onClick={stopRecording}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow-xs transition-colors"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                {lang === 'hi' ? 'समाप्त करें' : 'Stop & Save'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Audio Recorded Preview Player */}
      {audioUrl && (
        <div className="bg-white border border-emerald-200 rounded-xl p-3 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-bold text-emerald-800">
                {lang === 'hi' ? 'आवाज साक्ष्य संलग्न है' : 'Voice Evidence Attached'}
              </span>
              <span className="text-xs font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                {formatTime(recordingSeconds || existingAudio?.durationSeconds || 30)}
              </span>
            </div>

            <button
              type="button"
              onClick={deleteRecording}
              className="p-1.5 text-rose-600 hover:text-rose-800 hover:bg-rose-50 rounded-lg transition-colors"
              title="Delete audio note"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlayback}
              className="w-10 h-10 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-xs"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <audio
              ref={audioPlayerRef}
              src={audioUrl}
              onEnded={() => setIsPlaying(false)}
              className="w-full h-8"
              controls
            />
          </div>

          {existingAudio?.transcript && (
            <div className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200 italic">
              <span className="font-semibold text-slate-900 not-italic">Transcript: </span>
              "{existingAudio.transcript}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}
