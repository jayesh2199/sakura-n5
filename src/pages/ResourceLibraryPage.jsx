import React, { useState, useEffect, useMemo } from 'react';
import { Download, Upload, FileText, Trash2, Search, Eye, X, Presentation } from 'lucide-react';
import { GENERATED_RESOURCES } from '../data/resources';
import { idbListResources, idbSaveResource, idbDeleteResource, isIndexedDbAvailable } from '../utils/db';
import { sanitizeFilename, sanitizePlainText, validateUploadMagicBytes } from '../utils/security';
import { useApp } from '../context/AppContext';
import MascotCallout from '../components/MascotCallout';

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB safety cap
const ALLOWED_EXTS = ['pdf', 'pptx', 'ppt', 'txt', 'md'];

export default function ResourceLibraryPage() {
  const { showToast } = useApp();
  const [search, setSearch] = useState('');
  const [formatFilter, setFormatFilter] = useState('All');
  const [topicFilter, setTopicFilter] = useState('All');
  const [uploads, setUploads] = useState([]);
  const [uploadError, setUploadError] = useState('');
  const [showUploadForm, setShowUploadForm] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [topic, setTopic] = useState('Grammar');
  const [level, setLevel] = useState('Beginner');
  const [fileObj, setFileObj] = useState(null);
  const [previewItem, setPreviewItem] = useState(null); // { title, format, url?, text? }

  useEffect(() => {
    if (!isIndexedDbAvailable()) return;
    idbListResources()
      .then((rows) => setUploads(rows.sort((a, b) => b.createdAt - a.createdAt)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!previewItem) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (previewItem.revoke && previewItem.url) URL.revokeObjectURL(previewItem.url);
        setPreviewItem(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewItem]);

  const allItems = useMemo(() => {
    const builtIn = GENERATED_RESOURCES.map((r) => ({
      ...r,
      source: 'official',
      downloadUrl: `${import.meta.env.BASE_URL}${r.file}`,
    }));
    const userItems = uploads.map((u) => ({
      ...u,
      source: 'upload',
    }));
    const q = search.trim().toLowerCase();
    return [...userItems, ...builtIn].filter((item) => {
      if (formatFilter !== 'All' && item.format !== formatFilter) return false;
      if (topicFilter !== 'All' && item.topic !== topicFilter) return false;
      if (!q) return true;
      return `${item.title} ${item.description} ${item.topic} ${item.format}`.toLowerCase().includes(q);
    });
  }, [uploads, search, formatFilter, topicFilter]);

  const handleUpload = async (e) => {
    e.preventDefault();
    setUploadError('');
    if (!fileObj) {
      setUploadError('Please choose a PDF, PPT/PPTX, TXT, or MD file.');
      return;
    }
    const ext = fileObj.name.split('.').pop()?.toLowerCase() || '';
    if (!ALLOWED_EXTS.includes(ext)) {
      setUploadError(`Unsupported file type (.${ext}). Allowed: PDF, PPT, PPTX, TXT, MD.`);
      return;
    }
    if (fileObj.size > MAX_UPLOAD_BYTES) {
      setUploadError('File is larger than 10 MB. Please choose a smaller document.');
      return;
    }
    const sigCheck = await validateUploadMagicBytes(fileObj, ext);
    if (!sigCheck.ok) {
      setUploadError(sigCheck.error);
      return;
    }
    if (!isIndexedDbAvailable()) {
      setUploadError('IndexedDB storage is unavailable on this browser.');
      return;
    }

    try {
      const data = await fileObj.arrayBuffer();
      const safeName = sanitizeFilename(fileObj.name, `note.${ext}`);
      const record = {
        id: `up-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: sanitizePlainText(title, 80) || safeName,
        description: sanitizePlainText(desc, 220) || 'Personal uploaded study resource.',
        topic,
        level,
        format: ext.toUpperCase() === 'MD' ? 'NOTES' : ext.toUpperCase() === 'TXT' ? 'NOTES' : ext.toUpperCase(),
        fileName: safeName,
        mimeType: ext === 'pdf' ? 'application/pdf' : ext === 'txt' || ext === 'md' ? 'text/plain;charset=utf-8' : 'application/octet-stream',
        size: fileObj.size,
        data,
        createdAt: Date.now(),
      };
      await idbSaveResource(record);
      setUploads((prev) => [record, ...prev]);
      setTitle('');
      setDesc('');
      setFileObj(null);
      setShowUploadForm(false);
      showToast('Resource saved safely on your device!');
    } catch {
      setUploadError('Could not store the file in browser IndexedDB storage.');
    }
  };

  const downloadUpload = (item) => {
    const safeFile = sanitizeFilename(item.fileName, 'resource');
    const blob = new Blob([item.data], { type: item.mimeType || 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = safeFile;
    a.rel = 'noopener noreferrer';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast(`Download started: ${safeFile}`);
  };

  const previewResource = (item) => {
    if (item.source === 'official') {
      if (item.format === 'PDF') {
        setPreviewItem({ title: item.title, format: 'PDF', url: item.downloadUrl });
      } else {
        window.open(item.downloadUrl, '_blank', 'noopener,noreferrer');
      }
      return;
    }
    if (item.format === 'PDF') {
      const blob = new Blob([item.data], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      setPreviewItem({ title: item.title, format: 'PDF', url, revoke: true });
    } else if (item.format === 'NOTES') {
      const text = new TextDecoder('utf-8').decode(item.data);
      setPreviewItem({ title: item.title, format: 'NOTES', text });
    } else {
      downloadUpload(item);
    }
  };

  const closePreview = () => {
    if (previewItem?.revoke && previewItem?.url) URL.revokeObjectURL(previewItem.url);
    setPreviewItem(null);
  };

  const removeUpload = async (id) => {
    try {
      await idbDeleteResource(id);
      setUploads((prev) => prev.filter((u) => u.id !== id));
      showToast('Uploaded resource removed');
    } catch {
      showToast('Could not remove resource.');
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Educational Resource Library <span className="jp-sub">しりょう</span></h1>
          <p className="page-subtitle">
            Download original ZERO TO JAPAN printable PDFs, Kanji worksheets, and PPTX lesson decks — or upload your own study notes (stored privately in your browser).
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setShowUploadForm((v) => !v)}>
          <Upload size={16} /> {showUploadForm ? 'Close Uploader' : 'Upload My Resource'}
        </button>
      </div>

      <MascotCallout mascot="mochi">
        All built-in PDFs and slide decks are generated directly from original ZERO TO JAPAN lessons with embedded Japanese fonts — zero copied textbook pages! Uploaded files stay strictly private on your device.
      </MascotCallout>

      {showUploadForm && (
        <form onSubmit={handleUpload} className="card card-soft-sakura mb-4">
          <h2 className="card-title mb-3">Upload Your Own Study File (PDF, PPT, PPTX, TXT, MD · max 10 MB)</h2>
          <div className="grid-2 mb-3">
            <input className="input" placeholder="Resource title (e.g. My Verb Notes)" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <div className="flex gap-2">
              <select className="select" value={topic} onChange={(e) => setTopic(e.target.value)}>
                {['Scripts', 'Foundations', 'Grammar', 'Vocabulary', 'Kanji', 'Reading', 'Listening', 'Exams'].map((t) => <option key={t}>{t}</option>)}
              </select>
              <select className="select" value={level} onChange={(e) => setLevel(e.target.value)}>
                {['Beginner', 'JLPT N5', 'Supplementary'].map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>
          <textarea className="textarea mb-3" rows={2} placeholder="Short description (optional)" value={desc} onChange={(e) => setDesc(e.target.value)} />
          <input
            type="file"
            accept=".pdf,.ppt,.pptx,.txt,.md"
            onChange={(e) => setFileObj(e.target.files?.[0] || null)}
            className="mb-3"
          />
          {uploadError && <div className="notice notice-sakura mb-3">{uploadError}</div>}
          <div className="btn-group">
            <button type="submit" className="btn btn-primary">Save to My Library</button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowUploadForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="search-row">
        <div className="search-input-wrap">
          <Search size={16} />
          <input className="input" placeholder="Search PDFs, slides, worksheets..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="select" style={{ width: 'auto' }} value={formatFilter} onChange={(e) => setFormatFilter(e.target.value)}>
          <option value="All">All Formats</option>
          <option value="PDF">PDF</option>
          <option value="PPTX">PPTX</option>
          <option value="PPT">PPT</option>
          <option value="NOTES">Notes (TXT/MD)</option>
        </select>
        <select className="select" style={{ width: 'auto' }} value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)}>
          <option value="All">All Topics</option>
          {['Scripts', 'Foundations', 'Grammar', 'Vocabulary', 'Kanji', 'Reading', 'Listening', 'Exams'].map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      <div className="grid-2">
        {allItems.map((item) => (
          <div key={item.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="flex items-center justify-between gap-2" style={{ flexWrap: 'wrap' }}>
              <div className="flex items-center gap-2">
                <span className={`chip ${item.format === 'PDF' ? 'chip-sakura' : item.format === 'PPTX' || item.format === 'PPT' ? 'chip-blue' : 'chip-matcha'}`}>
                  {item.format === 'PPTX' || item.format === 'PPT' ? <Presentation size={12} /> : <FileText size={12} />} {item.format}
                </span>
                <span className="chip chip-neutral">{item.topic}</span>
                {item.source === 'upload' && <span className="chip chip-butter">My Upload</span>}
              </div>
              <span className="text-xs text-muted">{item.level}</span>
            </div>

            <div className="font-bold" style={{ fontSize: '1.05rem' }}>{item.title}</div>
            <p className="text-sm text-soft" style={{ flex: 1 }}>{item.description}</p>

            <div className="btn-group">
              {(item.format === 'PDF' || item.format === 'NOTES') && (
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => previewResource(item)}>
                  <Eye size={14} /> Preview
                </button>
              )}
              {item.source === 'official' ? (
                <a className="btn btn-primary btn-sm" href={item.downloadUrl} download={item.fileName} onClick={() => showToast(`Download started: ${item.fileName}`)}>
                  <Download size={14} /> Download
                </a>
              ) : (
                <>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => downloadUpload(item)}>
                    <Download size={14} /> Download
                  </button>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => removeUpload(item.id)} aria-label="Delete upload">
                    <Trash2 size={14} />
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {previewItem && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`Preview: ${previewItem.title}`} onClick={closePreview}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 880, height: '85vh', display: 'flex', flexDirection: 'column' }}>
            <div className="modal-header">
              <h2 style={{ fontSize: '1.15rem' }}>{previewItem.title}</h2>
              <button type="button" className="icon-btn" onClick={closePreview} aria-label="Close preview"><X size={18} /></button>
            </div>
            {previewItem.format === 'PDF' ? (
              <iframe title={previewItem.title} src={previewItem.url} referrerPolicy="no-referrer" style={{ flex: 1, width: '100%', border: '1px solid var(--border)', borderRadius: 12 }} />
            ) : (
              <pre style={{ flex: 1, overflow: 'auto', whiteSpace: 'pre-wrap', padding: 14, borderRadius: 12, background: 'var(--bg-subtle)', fontSize: '0.88rem' }}>{previewItem.text}</pre>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
