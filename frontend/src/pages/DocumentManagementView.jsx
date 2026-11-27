import React, { useEffect, useState, useRef } from 'react';
import { api } from '../api';
import {
  Upload,
  Search,
  FileText,
  Trash2,
  Download,
  Eye,
  Sparkles,
  X,
  FileSpreadsheet,
  Mail,
  AlertTriangle,
  CheckCircle,
  FileQuestion,
  Layers,
  Globe,
  Plus,
} from 'lucide-react';

export default function DocumentManagementView({ onNavigate }) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedCat, setSelectedCat] = useState('All');
  const [selectedFormat, setSelectedFormat] = useState('All');
  const [selectedLang, setSelectedLang] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Upload Modal State
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadFiles, setUploadFiles] = useState([]);
  const [uploadDept, setUploadDept] = useState('Operations');
  const [uploadCat, setUploadCat] = useState('Auto');
  const [uploadVersion, setUploadVersion] = useState('1.0');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [batchResults, setBatchResults] = useState(null);

  // View Document Modal State
  const [viewDoc, setViewDoc] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    loadDocuments();
  }, [selectedDept, selectedCat, selectedFormat, selectedLang, selectedStatus, searchTerm]);

  const loadDocuments = async () => {
    try {
      setLoading(true);
      const res = await api.getDocuments({
        department: selectedDept,
        category: selectedCat,
        file_type: selectedFormat,
        language: selectedLang,
        status: selectedStatus,
        search: searchTerm,
      });
      setDocuments(res.documents || []);
    } catch (err) {
      console.error('Failed to load documents:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilesSelected = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      setUploadFiles((prev) => [...prev, ...files]);
      setUploadError('');
    }
  };

  const handleRemoveQueuedFile = (index) => {
    setUploadFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (uploadFiles.length === 0) {
      setUploadError('Please select at least one document to upload.');
      return;
    }

    setUploading(true);
    setUploadError('');
    setBatchResults(null);

    const formData = new FormData();
    uploadFiles.forEach((file) => {
      formData.append('files', file);
    });
    formData.append('department', uploadDept);
    if (uploadCat !== 'Auto') {
      formData.append('category', uploadCat);
    }
    formData.append('version', uploadVersion);

    try {
      const res = await api.uploadDocumentsBatch(formData);
      setBatchResults(res);
      setUploadFiles([]);
      loadDocuments();
    } catch (err) {
      setUploadError(err.message || 'Batch upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (window.confirm(`Are you sure you want to permanently delete "${title}"?`)) {
      try {
        await api.deleteDocument(id);
        loadDocuments();
      } catch (err) {
        alert('Failed to delete: ' + err.message);
      }
    }
  };

  const handleOpenDoc = async (id) => {
    try {
      const docData = await api.getDocument(id);
      setViewDoc(docData);
    } catch (err) {
      alert('Error fetching document: ' + err.message);
    }
  };

  const getFormatBadge = (fileType) => {
    const ft = (fileType || '').toLowerCase().replace('.', '');
    switch (ft) {
      case 'pdf':
        return <span className="badge" style={{ background: '#FEE2E2', color: '#B91C1C' }}>PDF</span>;
      case 'docx':
      case 'doc':
        return <span className="badge" style={{ background: '#DBEAFE', color: '#1D4ED8' }}>DOCX</span>;
      case 'xlsx':
      case 'xls':
        return <span className="badge" style={{ background: '#DCFCE7', color: '#15803D' }}><FileSpreadsheet size={10} style={{ marginRight: 2 }} /> XLSX</span>;
      case 'csv':
        return <span className="badge" style={{ background: '#CCFBF1', color: '#0F766E' }}>CSV</span>;
      case 'eml':
        return <span className="badge" style={{ background: '#F3E8FF', color: '#7E22CE' }}><Mail size={10} style={{ marginRight: 2 }} /> EML</span>;
      default:
        return <span className="badge" style={{ background: '#F1F5F9', color: '#475569' }}>TXT</span>;
    }
  };

  const getLanguageBadge = (lang) => {
    if (lang === 'ml') {
      return <span className="badge" style={{ background: '#FEF3C7', color: '#B45309' }}>Malayalam (ML)</span>;
    } else if (lang === 'mixed') {
      return <span className="badge" style={{ background: '#E0E7FF', color: '#4338CA' }}>Bilingual</span>;
    }
    return <span className="badge" style={{ background: '#F8FAFC', color: '#475569', border: '1px solid #E2E8F0' }}>English (EN)</span>;
  };

  const getStatusBadge = (status, errorMsg) => {
    switch (status) {
      case 'processed':
        return <span className="badge" style={{ background: '#DCFCE7', color: '#166534' }}><CheckCircle size={10} style={{ marginRight: 3 }} /> Processed</span>;
      case 'ocr_required':
        return <span className="badge" style={{ background: '#FEF3C7', color: '#92400E' }} title={errorMsg}><AlertTriangle size={10} style={{ marginRight: 3 }} /> OCR Required</span>;
      case 'failed':
        return <span className="badge" style={{ background: '#FEE2E2', color: '#991B1B' }} title={errorMsg}><X size={10} style={{ marginRight: 3 }} /> Failed</span>;
      default:
        return <span className="badge" style={{ background: '#F1F5F9', color: '#64748B' }}>Processing...</span>;
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
            Document Management
          </h1>
          <p style={{ margin: '3px 0 0 0', fontSize: '0.75rem', color: '#64748B' }}>
            Multi-format repository supporting PDF, DOCX, TXT, XLSX, CSV & EML with bilingual NLP
          </p>
        </div>

        <button
          onClick={() => {
            setShowUploadModal(true);
            setBatchResults(null);
            setUploadFiles([]);
            setUploadError('');
          }}
          className="btn btn-primary"
          style={{ padding: '8px 16px', borderRadius: 8, fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <Upload size={14} /> Upload Documents
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="metro-card" style={{ padding: '14px 16px', marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={14} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 11 }} />
            <input
              type="text"
              placeholder="Search by title, filename or content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="metro-input"
              style={{ paddingLeft: 34, fontSize: '0.82rem' }}
            />
          </div>

          {/* Department */}
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="metro-input metro-select"
            style={{ width: 140, fontSize: '0.78rem' }}
          >
            <option value="All">All Departments</option>
            <option value="Operations">Operations</option>
            <option value="Engineering">Engineering</option>
            <option value="Safety & Security">Safety & Security</option>
            <option value="HR & Finance">HR & Finance</option>
            <option value="Management">Management</option>
          </select>

          {/* Category */}
          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="metro-input metro-select"
            style={{ width: 155, fontSize: '0.78rem' }}
          >
            <option value="All">All Categories</option>
            <option value="SOP">SOP</option>
            <option value="Incident Report">Incident Report</option>
            <option value="Maintenance Report">Maintenance Report</option>
            <option value="Shift Handover">Shift Handover</option>
            <option value="Email">Email</option>
            <option value="Safety Notice">Safety Notice</option>
          </select>

          {/* Format */}
          <select
            value={selectedFormat}
            onChange={(e) => setSelectedFormat(e.target.value)}
            className="metro-input metro-select"
            style={{ width: 120, fontSize: '0.78rem' }}
          >
            <option value="All">All Formats</option>
            <option value="pdf">PDF</option>
            <option value="docx">DOCX</option>
            <option value="xlsx">XLSX</option>
            <option value="csv">CSV</option>
            <option value="eml">EML</option>
            <option value="txt">TXT</option>
          </select>

          {/* Language */}
          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value)}
            className="metro-input metro-select"
            style={{ width: 120, fontSize: '0.78rem' }}
          >
            <option value="All">All Languages</option>
            <option value="en">English (EN)</option>
            <option value="ml">Malayalam (ML)</option>
            <option value="mixed">Bilingual</option>
          </select>

          {/* Status */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="metro-input metro-select"
            style={{ width: 130, fontSize: '0.78rem' }}
          >
            <option value="All">All Statuses</option>
            <option value="processed">Processed</option>
            <option value="ocr_required">OCR Required</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Documents Table */}
      <div className="metro-card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '40px 0', textAlign: 'center', color: '#64748B', fontSize: '0.85rem' }}>
            Loading document repository...
          </div>
        ) : documents.length === 0 ? (
          <div style={{ padding: '40px 0', textAlign: 'center', color: '#64748B', fontSize: '0.85rem' }}>
            No documents found matching your filter criteria.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.8rem' }}>
              <thead>
                <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', color: '#64748B' }}>
                  <th style={{ padding: '10px 14px', fontWeight: 600 }}>Document Title & Name</th>
                  <th style={{ padding: '10px 10px', fontWeight: 600 }}>Format</th>
                  <th style={{ padding: '10px 10px', fontWeight: 600 }}>Category</th>
                  <th style={{ padding: '10px 10px', fontWeight: 600 }}>Language</th>
                  <th style={{ padding: '10px 10px', fontWeight: 600 }}>Department</th>
                  <th style={{ padding: '10px 10px', fontWeight: 600 }}>Date</th>
                  <th style={{ padding: '10px 10px', fontWeight: 600 }}>Status</th>
                  <th style={{ padding: '10px 14px', fontWeight: 600, textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc) => (
                  <tr
                    key={doc.id}
                    style={{ borderBottom: '1px solid #F1F5F9' }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F8FAFC')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <td style={{ padding: '10px 14px', fontWeight: 600, color: '#101C35' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <FileText size={16} color="#0F766E" />
                        <div>
                          <div>{doc.title}</div>
                          <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 400 }}>{doc.filename} • {doc.page_count} {doc.page_count === 1 ? 'page' : 'pages'} • {(doc.file_size / 1024).toFixed(1)} KB</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '10px 10px' }}>
                      {getFormatBadge(doc.file_type)}
                    </td>
                    <td style={{ padding: '10px 10px', color: '#334155' }}>
                      {doc.category}
                    </td>
                    <td style={{ padding: '10px 10px' }}>
                      {getLanguageBadge(doc.language)}
                    </td>
                    <td style={{ padding: '10px 10px' }}>
                      <span className="badge badge-teal" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                        {doc.department}
                      </span>
                    </td>
                    <td style={{ padding: '10px 10px', color: '#64748B', whiteSpace: 'nowrap' }}>
                      {doc.upload_date ? doc.upload_date.substring(0, 10) : 'Recent'}
                    </td>
                    <td style={{ padding: '10px 10px' }}>
                      {getStatusBadge(doc.status, doc.error_message)}
                    </td>
                    <td style={{ padding: '10px 14px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: 4 }}>
                        <button
                          onClick={() => handleOpenDoc(doc.id)}
                          className="btn btn-outline"
                          style={{ padding: '5px 8px', fontSize: '0.72rem' }}
                          title="Inspect Extracted Text & Metadata"
                        >
                          <Eye size={13} />
                        </button>
                        {doc.status === 'processed' && (
                          <button
                            onClick={() => onNavigate('summarization', doc.id)}
                            className="btn btn-primary"
                            style={{ padding: '5px 10px', fontSize: '0.72rem' }}
                            title="Generate AI Summary"
                          >
                            <Sparkles size={13} /> Summary
                          </button>
                        )}
                        <a
                          href={api.downloadDocumentUrl(doc.id)}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-outline"
                          style={{ padding: '5px 8px', fontSize: '0.72rem', textDecoration: 'none' }}
                          title="Download Original File"
                        >
                          <Download size={13} />
                        </a>
                        <button
                          onClick={() => handleDelete(doc.id, doc.title)}
                          className="btn btn-danger"
                          style={{ padding: '5px 8px' }}
                          title="Delete Document"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Multi-Document Upload Modal */}
      {showUploadModal && (
        <div className="modal-backdrop">
          <div className="modal-content" style={{ padding: 22, maxWidth: 620, maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
                  Upload Documents
                </h2>
                <div style={{ fontSize: '0.74rem', color: '#64748B' }}>
                  Select one or multiple files (.pdf, .docx, .txt, .xlsx, .csv, .eml)
                </div>
              </div>
              <button
                onClick={() => setShowUploadModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B' }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Error Message */}
            {uploadError && (
              <div style={{ padding: '10px 14px', borderRadius: 6, background: '#FEE2E2', color: '#991B1B', fontSize: '0.78rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                <AlertTriangle size={15} /> {uploadError}
              </div>
            )}

            {/* Batch Results View */}
            {batchResults && (
              <div style={{ marginBottom: 16, background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 8, padding: 12 }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#101C35', marginBottom: 8 }}>
                  Upload Summary: {batchResults.processed_count} processed, {batchResults.duplicate_count} duplicates skipped, {batchResults.failed_count} failed
                </div>
                <div style={{ maxHeight: 180, overflowY: 'auto' }}>
                  {batchResults.results.map((res, i) => (
                    <div
                      key={i}
                      style={{
                        fontSize: '0.75rem',
                        padding: '6px 8px',
                        borderRadius: 6,
                        marginBottom: 4,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: res.status === 'processed' ? '#DCFCE7' : res.status === 'duplicate' ? '#FEF3C7' : '#FEE2E2',
                        color: res.status === 'processed' ? '#166534' : res.status === 'duplicate' ? '#92400E' : '#991B1B',
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>{res.filename}</span>
                      <span>
                        {res.status === 'processed' && '✓ Successfully Processed'}
                        {res.status === 'duplicate' && `⚠ Duplicate Skipped`}
                        {res.status === 'ocr_required' && '⚠ OCR Required'}
                        {res.status === 'failed' && `✕ ${res.error || 'Failed'}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handleUploadSubmit}>
              {/* Drag and drop selection zone */}
              <div
                onClick={() => fileInputRef.current?.click()}
                style={{
                  border: '2px dashed #CBD5E1',
                  borderRadius: 10,
                  padding: '24px 16px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  backgroundColor: '#F8FAFC',
                  marginBottom: 14,
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#27C6B5')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#CBD5E1')}
              >
                <input
                  type="file"
                  multiple
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  accept=".pdf,.docx,.doc,.txt,.xlsx,.xls,.csv,.eml"
                  onChange={handleFilesSelected}
                />
                <Upload size={28} color="#0F766E" style={{ margin: '0 auto 8px auto' }} />
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#101C35' }}>
                  Click to browse or drop documents here
                </div>
                <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: 4 }}>
                  Supports PDF, DOCX, TXT, Excel (XLSX), CSV, and Emails (EML)
                </div>
              </div>

              {/* Queued Files List */}
              {uploadFiles.length > 0 && (
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: 6 }}>
                    Files to Upload ({uploadFiles.length}):
                  </div>
                  <div style={{ maxHeight: 130, overflowY: 'auto', border: '1px solid #E2E8F0', borderRadius: 6, padding: 6, background: '#FFF' }}>
                    {uploadFiles.map((f, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: '0.75rem',
                          padding: '4px 6px',
                          borderBottom: idx < uploadFiles.length - 1 ? '1px solid #F1F5F9' : 'none',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {getFormatBadge(f.name.split('.').pop())}
                          <span style={{ fontWeight: 500, color: '#1E293B' }}>{f.name}</span>
                          <span style={{ color: '#94A3B8', fontSize: '0.7rem' }}>({(f.size / 1024).toFixed(1)} KB)</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveQueuedFile(idx)}
                          style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: 2 }}
                          title="Remove"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Department, Category, Version */}
              <div className="grid-3" style={{ marginBottom: 16, gap: 10 }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>
                    Department
                  </label>
                  <select
                    value={uploadDept}
                    onChange={(e) => setUploadDept(e.target.value)}
                    className="metro-input metro-select"
                    style={{ fontSize: '0.78rem' }}
                  >
                    <option value="Operations">Operations</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Safety & Security">Safety & Security</option>
                    <option value="HR & Finance">HR & Finance</option>
                    <option value="Management">Management</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>
                    Category
                  </label>
                  <select
                    value={uploadCat}
                    onChange={(e) => setUploadCat(e.target.value)}
                    className="metro-input metro-select"
                    style={{ fontSize: '0.78rem' }}
                  >
                    <option value="Auto">Auto-Detect (Recommended)</option>
                    <option value="SOP">SOP</option>
                    <option value="Incident Report">Incident Report</option>
                    <option value="Maintenance Report">Maintenance Report</option>
                    <option value="Shift Handover">Shift Handover</option>
                    <option value="Email">Email</option>
                    <option value="Safety Notice">Safety Notice</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>
                    Version Tag
                  </label>
                  <input
                    type="text"
                    value={uploadVersion}
                    onChange={(e) => setUploadVersion(e.target.value)}
                    className="metro-input"
                    style={{ fontSize: '0.78rem' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="btn btn-outline"
                  style={{ padding: '7px 14px', fontSize: '0.8rem' }}
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={uploading || uploadFiles.length === 0}
                  className="btn btn-primary"
                  style={{ padding: '7px 16px', fontSize: '0.8rem' }}
                >
                  {uploading ? `Processing ${uploadFiles.length} file(s)...` : `Upload ${uploadFiles.length > 0 ? uploadFiles.length : ''} Document(s)`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Inspect Document Modal */}
      {viewDoc && (
        <div className="modal-backdrop">
          <div className="modal-content" style={{ maxWidth: 740, padding: 22, maxHeight: '88vh', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  {getFormatBadge(viewDoc.document.file_type)}
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
                    {viewDoc.document.title}
                  </h2>
                </div>
                <div style={{ fontSize: '0.74rem', color: '#64748B', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <span><strong>Filename:</strong> {viewDoc.document.filename}</span>
                  <span>•</span>
                  <span><strong>Dept:</strong> {viewDoc.document.department}</span>
                  <span>•</span>
                  <span><strong>Category:</strong> {viewDoc.document.category}</span>
                  <span>•</span>
                  <span><strong>Language:</strong> {viewDoc.document.language === 'ml' ? 'Malayalam (ML)' : viewDoc.document.language === 'mixed' ? 'Bilingual' : 'English (EN)'}</span>
                  <span>•</span>
                  <span><strong>Status:</strong> {viewDoc.document.status}</span>
                </div>
              </div>
              <button
                onClick={() => setViewDoc(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B' }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Error or OCR Warning */}
            {viewDoc.document.error_message && (
              <div style={{ padding: '8px 12px', background: '#FEF3C7', color: '#92400E', borderRadius: 6, fontSize: '0.75rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                <AlertTriangle size={14} /> {viewDoc.document.error_message}
              </div>
            )}

            {/* Chunks / Extracted text */}
            <div style={{ flex: 1, overflowY: 'auto', background: '#F8FAFC', padding: 12, borderRadius: 8, border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                <span>Extracted Chunks ({viewDoc.chunks?.length || 0})</span>
                <span>Total Words: {viewDoc.document.word_count || 0}</span>
              </div>

              {viewDoc.chunks && viewDoc.chunks.length > 0 ? (
                viewDoc.chunks.map((chunk, idx) => (
                  <div key={idx} style={{ background: '#FFFFFF', padding: 10, borderRadius: 6, marginBottom: 8, fontSize: '0.78rem', color: '#334155', border: '1px solid #E2E8F0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#0F766E', fontWeight: 600, fontSize: '0.72rem', marginBottom: 4 }}>
                      <span>Page {chunk.page_number} • {chunk.section_title}</span>
                      <span>Chunk #{chunk.chunk_index}</span>
                    </div>
                    <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.45 }}>{chunk.text_content}</div>
                  </div>
                ))
              ) : (
                <div style={{ padding: 20, textAlign: 'center', color: '#64748B', fontSize: '0.8rem' }}>
                  {viewDoc.document.raw_text ? (
                    <div style={{ whiteSpace: 'pre-wrap', textAlign: 'left' }}>{viewDoc.document.raw_text}</div>
                  ) : (
                    'No extractable text found in this document.'
                  )}
                </div>
              )}
            </div>

            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              {viewDoc.document.status === 'processed' && (
                <button
                  onClick={() => {
                    setViewDoc(null);
                    onNavigate('summarization', viewDoc.document.id);
                  }}
                  className="btn btn-primary"
                  style={{ padding: '6px 14px', fontSize: '0.8rem' }}
                >
                  <Sparkles size={13} /> View AI Summary
                </button>
              )}
              <button
                onClick={() => setViewDoc(null)}
                className="btn btn-outline"
                style={{ padding: '6px 14px', fontSize: '0.8rem' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
