import React from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertTriangle, Clock, Trash2 } from 'lucide-react';
import type { IntakeDocument, DocumentType } from '../../types/intake';

interface DocumentUploadProps {
  documents: IntakeDocument[];
  onUpload: (type: DocumentType, fileName: string, sizeKb: number) => void;
  onRemove: (id: string) => void;
}

const REQUIRED_DOCUMENTS: { type: DocumentType; label: string; helper: string }[] = [
  {
    type: 'Passport / Photo ID',
    label: 'Primary Identity Document',
    helper: 'Valid UK/International Passport or Driving Licence'
  },
  {
    type: 'Proof of Address (Utility Bill)',
    label: 'Proof of Address',
    helper: 'Utility bill, council tax, or bank statement dated within 3 months'
  },
  {
    type: 'Source of Funds Statement',
    label: 'Source of Funds Verification',
    helper: '6 months bank statements or proof of origin for capital'
  }
];

export const DocumentUpload: React.FC<DocumentUploadProps> = ({
  documents,
  onUpload,
  onRemove
}) => {
  const handleSimulatedUpload = (type: DocumentType) => {
    const randomSize = Math.floor(Math.random() * 2500) + 800;
    const fakeFileName = `${type.replace(/[^a-zA-Z0-9]/g, '_')}_Verification.pdf`;
    onUpload(type, fakeFileName, randomSize);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-900">Required Verification Documents</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Please upload clear scans or PDFs for anti-money laundering (AML) and compliance verification.
        </p>
      </div>

      <div className="space-y-4">
        {REQUIRED_DOCUMENTS.map((req) => {
          const uploadedDoc = documents.find((d) => d.document_type === req.type);

          return (
            <div 
              key={req.type}
              className={`p-4 rounded-xl border transition-all ${
                uploadedDoc 
                  ? 'border-slate-200 bg-slate-50/50' 
                  : 'border-dashed border-slate-300 hover:border-indigo-400 bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                
                {/* Document Information */}
                <div className="flex items-start space-x-3.5">
                  <div className={`p-2.5 rounded-lg shrink-0 ${
                    uploadedDoc?.status === 'verified' 
                      ? 'bg-emerald-100 text-emerald-700'
                      : uploadedDoc?.status === 'rejected'
                      ? 'bg-rose-100 text-rose-700'
                      : uploadedDoc
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{req.label}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{req.helper}</p>

                    {uploadedDoc && (
                      <div className="flex items-center space-x-2 mt-2">
                        <span className="text-xs font-mono font-medium text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                          {uploadedDoc.file_name} ({(uploadedDoc.file_size_kb / 1024).toFixed(2)} MB)
                        </span>

                        {uploadedDoc.status === 'verified' && (
                          <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>Verified</span>
                          </span>
                        )}

                        {uploadedDoc.status === 'uploaded' && (
                          <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                            <Clock className="w-3 h-3 text-indigo-600" />
                            <span>Pending Audit</span>
                          </span>
                        )}

                        {uploadedDoc.status === 'rejected' && (
                          <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full">
                            <AlertTriangle className="w-3 h-3 text-rose-600" />
                            <span>Action Required</span>
                          </span>
                        )}
                      </div>
                    )}

                    {uploadedDoc?.rejection_reason && (
                      <p className="text-xs text-rose-600 bg-rose-50 p-2 rounded-lg border border-rose-200 mt-2">
                        <strong>Reason:</strong> {uploadedDoc.rejection_reason}
                      </p>
                    )}
                  </div>
                </div>

                {/* Upload Action Button */}
                <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
                  {uploadedDoc ? (
                    <button
                      onClick={() => onRemove(uploadedDoc.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Remove file"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleSimulatedUpload(req.type)}
                      className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm transition-all"
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>Upload File</span>
                    </button>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};