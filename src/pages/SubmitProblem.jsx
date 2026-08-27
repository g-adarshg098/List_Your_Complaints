import React, { useState, useEffect } from 'react';
import LiveAIPreview from '../components/LiveAIPreview';
import { createProblem, previewAI } from '../services/api';
import { 
  Send, 
  MapPin, 
  FileText, 
  Image as ImageIcon, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

export default function SubmitProblem({ setActiveTab }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    category: 'Auto-Detect',
    imageUrl: ''
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiPreviewData, setAiPreviewData] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  // Debounced live AI evaluation as user types title, description, location
  useEffect(() => {
    if (!formData.title && !formData.description) {
      setAiPreviewData(null);
      return;
    }

    const timer = setTimeout(async () => {
      setAiLoading(true);
      try {
        const res = await previewAI(formData.title, formData.description, formData.location);
        if (res.success) {
          setAiPreviewData(res.data);
        }
      } catch (err) {
        console.error('Live AI preview failed:', err);
      } finally {
        setAiLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [formData.title, formData.description, formData.location]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handlePresetSample = (sample) => {
    setFormData({
      title: sample.title,
      description: sample.description,
      location: sample.location,
      category: 'Auto-Detect',
      imageUrl: sample.imageUrl
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('location', formData.location);
      data.append('category', formData.category);

      if (selectedFile) {
        data.append('image', selectedFile);
      } else if (formData.imageUrl) {
        data.append('imageUrl', formData.imageUrl);
      }

      const res = await createProblem(data);
      if (res.success) {
        setSuccessMessage(res.message);
        setTimeout(() => {
          setActiveTab('problems');
        }, 1800);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Failed to submit problem report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          Citizen Problem Submission Portal
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
          Report a public issue. Our JS AI Engine will automatically classify, assign priority, detect duplicates, and route to the correct university department.
        </p>
      </div>

      {/* Preset Quick Fill Demo Buttons */}
      <div className="glass-panel" style={{ padding: '0.85rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.8rem', color: '#818cf8', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <Sparkles size={14} /> Quick Demo Samples:
        </span>

        <button 
          type="button"
          className="btn-secondary"
          style={{ padding: '0.3rem 0.65rem', fontSize: '0.75rem' }}
          onClick={() => handlePresetSample({
            title: 'Water Pipe Leakage and Road Overflow in Zone 3',
            description: 'Main underground water supply line has cracked. Clean drinking water is gushing out on the road near the market square.',
            location: 'Market Square, Zone 3, North Campus',
            imageUrl: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=600&auto=format&fit=crop&q=60'
          })}
        >
          🚰 Water Leak Sample
        </button>

        <button 
          type="button"
          className="btn-secondary"
          style={{ padding: '0.3rem 0.65rem', fontSize: '0.75rem' }}
          onClick={() => handlePresetSample({
            title: 'Live High Voltage Wire Hanging Loose Near Primary School',
            description: 'Storm damaged an electric pole and high voltage wire is hanging loose over the street. Severe safety risk for schoolchildren.',
            location: 'School Road, Sector 9',
            imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&auto=format&fit=crop&q=60'
          })}
        >
          ⚡ Live Electrical Wire
        </button>

        <button 
          type="button"
          className="btn-secondary"
          style={{ padding: '0.3rem 0.65rem', fontSize: '0.75rem' }}
          onClick={() => handlePresetSample({
            title: 'Overflowing Waste Bins & Stagnant Garbage near Boys Hostel',
            description: 'Garbage bins near Hostel 3 have not been emptied for 4 days. Strong foul odor and mosquito breeding hazard observed.',
            location: 'Hostel Block 3, North Campus',
            imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&auto=format&fit=crop&q=60'
          })}
        >
          ♻️ Duplicate Waste Sample
        </button>
      </div>

      <div className="grid-2" style={{ gap: '2rem', alignItems: 'flex-start' }}>
        {/* Form Column */}
        <form className="glass-card" onSubmit={handleSubmit}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            Problem Details & Location
          </h3>

          {/* Title */}
          <div className="form-group">
            <label className="form-label">
              <FileText size={16} /> Problem Title *
            </label>
            <input 
              type="text" 
              name="title" 
              className="form-input"
              placeholder="e.g. Broken streetlight causing dark alley hazard"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">
              <FileText size={16} /> Detailed Problem Description *
            </label>
            <textarea 
              name="description" 
              rows={4} 
              className="form-textarea"
              placeholder="Provide complete details (e.g. causes, severity, impact on residents)..."
              value={formData.description}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Location */}
          <div className="form-group">
            <label className="form-label">
              <MapPin size={16} /> Location / Address *
            </label>
            <input 
              type="text" 
              name="location" 
              className="form-input"
              placeholder="e.g. Sector 5, University Main Road, Gate 2"
              value={formData.location}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Category Override Optional */}
          <div className="form-group">
            <label className="form-label">
              Category Preference
            </label>
            <select 
              name="category" 
              className="form-select"
              value={formData.category}
              onChange={handleInputChange}
            >
              <option value="Auto-Detect">✨ Auto-Detect with AI (Recommended)</option>
              <option value="Water Management">Water Management</option>
              <option value="Sanitation">Sanitation</option>
              <option value="Agriculture">Agriculture</option>
              <option value="Road and Transport">Road and Transport</option>
              <option value="Electricity">Electricity</option>
              <option value="General">General</option>
            </select>
          </div>

          {/* Image Evidence Upload */}
          <div className="form-group">
            <label className="form-label">
              <ImageIcon size={16} /> Image Evidence (Optional)
            </label>
            <input 
              type="file" 
              accept="image/*" 
              className="form-input"
              onChange={handleFileChange}
            />
            {imagePreview && (
              <div style={{ marginTop: '0.75rem', height: '150px', borderRadius: '10px', overflow: 'hidden' }}>
                <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            )}
          </div>

          {/* Status Alerts */}
          {successMessage && (
            <div style={{ background: 'rgba(34, 197, 94, 0.15)', border: '1px solid rgba(34, 197, 94, 0.4)', borderRadius: '10px', padding: '0.85rem', color: '#4ade80', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <CheckCircle2 size={18} />
              {successMessage} Redirecting to triage board...
            </div>
          )}

          {errorMessage && (
            <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.4)', borderRadius: '10px', padding: '0.85rem', color: '#f87171', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <AlertCircle size={18} />
              {errorMessage}
            </div>
          )}

          <button 
            type="submit" 
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '0.85rem', fontSize: '1rem', marginTop: '0.5rem' }}
            disabled={loading}
          >
            {loading ? 'Processing Submission...' : 'Submit Grievance to AI Engine'}
            <Send size={18} />
          </button>
        </form>

        {/* Live AI Engine Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <LiveAIPreview aiAnalysis={aiPreviewData} loading={aiLoading} />
        </div>
      </div>
    </div>
  );
}
