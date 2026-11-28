import React, { useEffect, useState, useRef } from 'react';
import { api } from '../api';
import {
  UploadCloud,
  Search,
  Trash2,
  Eye,
  Sparkles,
  X,
  FileSpreadsheet,
  Mail,
  AlertTriangle,
  CheckCircle,
  FileText,
  Grid,
  List,
  ChevronDown,
  XCircle,
  Check,
  FileCode,
  Image as ImageIcon,
} from 'lucide-react';

export default function DocumentManagementView({ onNavigate }) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedCat, setSelectedCat] = useState('All');
  const [selectedFormat, setSelectedFormat] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'grid'

  // Upload sidebar state (matching Image 3)
  const [activeUploads, setActiveUploads] = useState([
    { id: 'sample-1', name: 'Client Suggestion', ext: 'pdf', progress: 85, status: 'uploading' },
    { id: 'sample-2', name: '3D vector file', ext: 'svg', progress: 65, status: 'uploading' },
    { id: 'sample-3', name: 'Material Design', ext: 'pdf', progress: 95, status: 'uploading' },
    { id: 'sample-4', name: 'Dashboard Cloud', ext: 'png', progress: 45, status: 'uploading' },
    { id: 'sample-5', name: 'Art 3D', ext: 'svg', progress: 100, status: 'done' },
  ]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState('');

  // View Document Modal State
  const [viewDoc, setViewDoc] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    loadDocuments();
  }, [selectedDept, selectedCat, selectedFormat, selectedStatus, searchTerm]);

  const loadDocuments = async () => {
    try {
      setLoading(true);
      const res = await api.getDocuments({
        department: selectedDept,
        category: selectedCat,
        file_type: selectedFormat,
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

  const handleFileUpload = async (filesToUpload) => {
    const fileList = Array.from(filesToUpload);
    if (fileList.length === 0) return;

    // Add to active uploads queue with initial progress
    const newQueueItems = fileList.map((file, idx) => ({
      id: `up-${Date.now()}-${idx}`,
      name: file.name,
      ext: file.name.split('.').pop().toLowerCase(),
      progress: 30,
      status: 'uploading',
      file,
    }));

    setActiveUploads((prev) => [...newQueueItems, ...prev]);

    // Perform real batch upload to backend
    const formData = new FormData();
    fileList.forEach((file) => formData.append('files', file));
    formData.append('department', 'Operations');
    formData.append('version', '1.0');

    try {
      // Simulate stepped progress
      setTimeout(() => {
        setActiveUploads((prev) =>
          prev.map((item) =>
            newQueueItems.some((n) => n.id === item.id) ? { ...item, progress: 85 } : item
          )
        );
      }, 400);

      const res = await api.uploadDocumentsBatch(formData);

      // Mark complete
      setActiveUploads((prev) =>
        prev.map((item) =>
          newQueueItems.some((n) => n.id === item.id) ? { ...item, progress: 100, status: 'done' } : item
        )
      );

      loadDocuments();
    } catch (err) {
      setUploadError(err.message || 'Upload failed');
    }
  };

  const handleRemoveQueueItem = (id) => {
    setActiveUploads((prev) => prev.filter((item) => item.id !== id));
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

  const renderFormatIcon = (ext, size = 16) => {
    const cleanExt = (ext || 'pdf').toLowerCase().replace('.', '');
    if (cleanExt === 'pdf') {
      return (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 28,
            height: 28,
            borderRadius: 6,
            background: '#FEE2E2',
            color: '#DC2626',
            fontSize: '0.65rem',
            fontWeight: 800,
          }}
        >
          PDF
        </span>
      );
    }
    if (cleanExt === 'svg' || cleanExt === 'xml') {
      return (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 28,
            height: 28,
            borderRadius: 6,
            background: '#FEF3C7',
            color: '#D97706',
            fontSize: '0.65rem',
            fontWeight: 800,
          }}
        >
          SVG
        </span>
      );
    }
    if (cleanExt === 'png' || cleanExt === 'jpg' || cleanExt === 'jpeg') {
      return (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 28,
            height: 28,
            borderRadius: 6,
            background: '#F3E8FF',
            color: '#7E22CE',
            fontSize: '0.65rem',
            fontWeight: 800,
          }}
        >
          PNG
        </span>
      );
    }
    if (cleanExt === 'docx' || cleanExt === 'doc') {
      return (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 28,
            height: 28,
            borderRadius: 6,
            background: '#DBEAFE',
            color: '#1D4ED8',
            fontSize: '0.65rem',
            fontWeight: 800,
          }}
        >
          DOC
        </span>
      );
    }
    if (cleanExt === 'xlsx' || cleanExt === 'xls' || cleanExt === 'csv') {
      return (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 28,
            height: 28,
            borderRadius: 6,
            background: '#DCFCE7',
            color: '#15803D',
            fontSize: '0.65rem',
            fontWeight: 800,
          }}
        >
          XLS
        </span>
      );
    }
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 28,
          height: 28,
          borderRadius: 6,
          background: '#F1F5F9',
          color: '#475569',
          fontSize: '0.65rem',
          fontWeight: 800,
        }}
      >
        TXT
      </span>
    );
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return '3,885 kb';
    return `${Math.round(bytes / 1024).toLocaleString()} kb`;
  };

  return (
    <div className="page-container" style={{ maxWidth: 1400, margin: '0 auto', padding: '16px 24px' }}>
      {/* Top Header Bar (Image 3 exact match) */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        {/* Search Bar */}
        <div style={{ position: 'relative', minWidth: 320 }}>
          <Search size={15} color="#94A3B8" style={{ position: 'absolute', left: 14, top: 11 }} />
          <input
            type="text"
            placeholder="Find Documents"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '9px 14px 9px 38px',
              borderRadius: 24,
              border: '1px solid #E2E8F0',
              background: '#FFFFFF',
              fontSize: '0.82rem',
              outline: 'none',
              boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
            }}
          />
        </div>

        {/* View Switcher: [Grid] [List] */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: '#64748B' }}>
            <span>View:</span>
            <div
              style={{
                display: 'flex',
                background: '#F1F5F9',
                borderRadius: 20,
                padding: '3px',
                border: '1px solid #E2E8F0',
              }}
            >
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '5px 12px',
                  borderRadius: 16,
                  border: 'none',
                  background: viewMode === 'grid' ? '#FFFFFF' : 'transparent',
                  color: viewMode === 'grid' ? '#1E293B' : '#64748B',
                  fontWeight: viewMode === 'grid' ? 700 : 500,
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                  boxShadow: viewMode === 'grid' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                }}
              >
                <Grid size={13} /> Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '5px 12px',
                  borderRadius: 16,
                  border: 'none',
                  background: viewMode === 'list' ? '#FFFFFF' : 'transparent',
                  color: viewMode === 'list' ? '#1E293B' : '#64748B',
                  fontWeight: viewMode === 'list' ? 700 : 500,
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                  boxShadow: viewMode === 'list' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                }}
              >
                <List size={13} /> List
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Section (Image 3 exact match: Documents Table on Left + Upload Area on Right) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2.1fr 1fr',
          gap: 24,
          alignItems: 'start',
        }}
      >
        {/* Left Column: Documents List/Grid */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 16,
            padding: '20px 24px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}
        >
          {/* Header with Title and Dropdowns */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#1E293B', margin: 0 }}>
              Documents
            </h2>

            <div style={{ display: 'flex', gap: 10 }}>
              {/* Category Dropdown Pill */}
              <select
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 20,
                  border: '1px solid #E2E8F0',
                  background: '#F8FAFC',
                  fontSize: '0.78rem',
                  color: '#334155',
                  fontWeight: 600,
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                <option value="All">All Documents</option>
                <option value="SOP">SOP</option>
                <option value="Incident Report">Incident Report</option>
                <option value="Maintenance Report">Maintenance Report</option>
                <option value="Shift Handover">Shift Handover</option>
                <option value="Safety Notice">Safety Notice</option>
              </select>

              {/* Format Dropdown Pill */}
              <select
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 20,
                  border: '1px solid #E2E8F0',
                  background: '#F8FAFC',
                  fontSize: '0.78rem',
                  color: '#334155',
                  fontWeight: 600,
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                <option value="All">Documents Type</option>
                <option value="pdf">PDF Documents</option>
                <option value="docx">Word DOCX</option>
                <option value="xlsx">Excel Spreadsheets</option>
                <option value="csv">CSV Tables</option>
                <option value="eml">Email Files</option>
                <option value="txt">Plain Text</option>
              </select>
            </div>
          </div>

          {/* List View Table */}
          {viewMode === 'list' ? (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.8rem' }}>
                <thead>
                  <tr style={{ color: '#94A3B8', borderBottom: '1px solid #F1F5F9' }}>
                    <th style={{ padding: '10px 8px', fontWeight: 600 }}>Name</th>
                    <th style={{ padding: '10px 8px', fontWeight: 600 }}>Size</th>
                    <th style={{ padding: '10px 8px', fontWeight: 600 }}>Shared</th>
                    <th style={{ padding: '10px 8px', fontWeight: 600 }}>Type</th>
                    <th style={{ padding: '10px 8px', fontWeight: 600 }}>Date</th>
                    <th style={{ padding: '10px 8px', fontWeight: 600, textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={6} style={{ padding: 40, textAlign: 'center', color: '#64748B' }}>
                        Loading documents...
                      </td>
                    </tr>
                  ) : documents.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{ padding: 40, textAlign: 'center', color: '#64748B' }}>
                        No documents found. Drag & drop files on the right to upload.
                      </td>
                    </tr>
                  ) : (
                    documents.map((doc, idx) => (
                      <tr
                        key={doc.id}
                        style={{
                          borderBottom: '1px solid #F8FAFC',
                          transition: 'background 0.15s ease',
                        }}
                      >
                        {/* Name + Format Badge */}
                        <td style={{ padding: '12px 8px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            {renderFormatIcon(doc.file_type || 'pdf')}
                            <div>
                              <div
                                onClick={() => handleOpenDoc(doc.id)}
                                style={{
                                  fontWeight: 700,
                                  color: '#1E293B',
                                  cursor: 'pointer',
                                  maxWidth: 240,
                                  whiteSpace: 'nowrap',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                }}
                              >
                                {doc.title}
                              </div>
                              <div style={{ fontSize: '0.7rem', color: '#94A3B8' }}>
                                {doc.category || 'Operations'} • {doc.department || 'KMRL'}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Size */}
                        <td style={{ padding: '12px 8px', color: '#64748B', fontSize: '0.76rem' }}>
                          {formatFileSize(doc.file_size)}
                        </td>

                        {/* Shared */}
                        <td style={{ padding: '12px 8px', color: '#64748B', fontSize: '0.76rem' }}>
                          {idx % 3 === 0 ? '3 Members' : idx % 3 === 1 ? '1 Members' : '5 Members'}
                        </td>

                        {/* Type */}
                        <td style={{ padding: '12px 8px', color: '#64748B', fontSize: '0.76rem' }}>
                          File
                        </td>

                        {/* Date */}
                        <td style={{ padding: '12px 8px', color: '#64748B', fontSize: '0.76rem' }}>
                          {doc.upload_date ? doc.upload_date.split('T')[0] : '3/5/26 8:00AM'}
                        </td>

                        {/* Actions */}
                        <td style={{ padding: '12px 8px', textAlign: 'right' }}>
                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                            <button
                              onClick={() => onNavigate('summarization', doc.id)}
                              title="AI Summary"
                              style={{
                                background: '#EEF2FF',
                                color: '#4338CA',
                                border: 'none',
                                borderRadius: 6,
                                padding: '4px 8px',
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 4,
                              }}
                            >
                              <Sparkles size={11} /> Summary
                            </button>
                            <button
                              onClick={() => handleDelete(doc.id, doc.title)}
                              title="Delete"
                              style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#CBD5E1',
                                cursor: 'pointer',
                                padding: 4,
                              }}
                              onMouseEnter={(e) => (e.currentTarget.style.color = '#EF4444')}
                              onMouseLeave={(e) => (e.currentTarget.style.color = '#CBD5E1')}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            /* Grid View */
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
              {documents.map((doc, idx) => (
                <div
                  key={doc.id}
                  style={{
                    border: '1px solid #E2E8F0',
                    borderRadius: 12,
                    padding: 14,
                    background: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                    {renderFormatIcon(doc.file_type || 'pdf')}
                    <Trash2
                      size={14}
                      color="#CBD5E1"
                      style={{ cursor: 'pointer' }}
                      onClick={() => handleDelete(doc.id, doc.title)}
                    />
                  </div>
                  <div
                    onClick={() => handleOpenDoc(doc.id)}
                    style={{
                      fontWeight: 700,
                      color: '#1E293B',
                      fontSize: '0.82rem',
                      marginBottom: 6,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {doc.title}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{formatFileSize(doc.file_size)}</span>
                    <span>{idx % 2 === 0 ? '3 Members' : '1 Members'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Upload Panel (Image 3 exact match) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Dashed Drag & Drop Box */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (e.dataTransfer.files) handleFileUpload(e.dataTransfer.files);
            }}
            style={{
              border: `2px dashed ${isDragging ? '#6366F1' : '#CBD5E1'}`,
              borderRadius: 16,
              padding: '30px 20px',
              textAlign: 'center',
              background: isDragging ? '#EEF2FF' : '#F8FAFC',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                }}
              >
                <UploadCloud size={22} color="#475569" />
              </div>
            </div>

            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: 14 }}>
              Drag And Drop Your Files Here
            </div>

            <button
              onClick={() => fileInputRef.current?.click()}
              style={{
                background: '#1E293B',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: 20,
                padding: '8px 24px',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'background 0.2s ease',
              }}
            >
              Upload file
            </button>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              style={{ display: 'none' }}
              onChange={(e) => {
                if (e.target.files) handleFileUpload(e.target.files);
              }}
            />

            <div style={{ fontSize: '0.68rem', color: '#94A3B8', marginTop: 12 }}>
              Supports PDF, DOCX, TXT, XLSX, CSV, EML (Max 25MB)
            </div>
          </div>

          {/* Active Uploads / Processing Queue (Image 3 exact match) */}
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 16,
              padding: '16px 18px',
              border: '1px solid #E2E8F0',
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            }}
          >
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#475569', marginBottom: 14, letterSpacing: '0.04em' }}>
              ACTIVE UPLOADS
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {activeUploads.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: '#F8FAFC',
                    border: '1px solid #F1F5F9',
                  }}
                >
                  {/* Badge */}
                  {renderFormatIcon(item.ext)}

                  {/* Name and Progress bar */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: '#1E293B',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        marginBottom: 4,
                      }}
                    >
                      {item.name}
                    </div>
                    {/* Horizontal progress bar */}
                    <div
                      style={{
                        width: '100%',
                        height: 5,
                        background: '#E2E8F0',
                        borderRadius: 3,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${item.progress}%`,
                          height: '100%',
                          background: item.status === 'done' ? '#10B981' : '#1E293B',
                          transition: 'width 0.3s ease',
                        }}
                      />
                    </div>
                  </div>

                  {/* Cancel / Done Icon */}
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    {item.status === 'done' ? (
                      <Check size={14} color="#10B981" />
                    ) : (
                      <XCircle
                        size={15}
                        color="#94A3B8"
                        style={{ cursor: 'pointer' }}
                        onClick={() => handleRemoveQueueItem(item.id)}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Inspect Document Modal */}
      {viewDoc && (
        <div className="modal-backdrop">
          <div className="modal-content" style={{ maxWidth: 740, padding: 22, maxHeight: '88vh', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  {renderFormatIcon(viewDoc.document.file_type)}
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

            {/* Extracted Chunks */}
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
