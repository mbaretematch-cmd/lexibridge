import React, { useState } from 'react';
import { X, CheckCircle2, XCircle, FileText, Download } from 'lucide-react';
import type { IntakeDocument, CaseWithRelations } from '../../types/intake';

interface DocumentModalProps {
  currentCase: CaseWithRelations;
  document: IntakeDocument;
  onClose: () => void;
  onVerify: (caseId: string, docId: string) => void;
  onReject: (caseId: string, docId: string, reason: string) => void;
}

export const DocumentModal: React.FC<DocumentModalProps> = ({
  currentCase,
  document,
  onClose,
  onVerify,
  onReject
}) => {
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);

  const handleConfirmReject = () => {
    if (!rejectReason.trim()) return;
    onReject(currentCase.id, document.id, rejectReason);
    onClose();
  };

  const handleConfirmVerify = () => {
    onVerify(currentCase.id, document.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-900 text-white">
          <div className="flex items-center space-x-2.5">
            <FileText className="w-5 h-5 text-indigo-400" />
            <div>
              <h3 className="text-sm font-bold">{document.document_type}</h3>
              <p className="text-[11px] text-slate-400 font-mono">Case: {currentCase.case_reference} ({currentCase.client_name})</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Document Inspection Preview */}
        <div className="p-6">
          <div className="bg-slate-100 rounded-xl p-8 border border-slate-200 flex flex-col items-center justify-center text-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-3 text-indigo-600">
              <FileText className="w-8 h-8" />
            </div>
            <p className="text-sm font-bold text-slate-900">{document.file_name}</p>
            <p className="text-xs text-slate-500 mt-0.5">
              {(document.file_size_kb / 1024).toFixed(2)} MB • Uploaded {new Date(document.uploaded_at).toLocaleDateString('en-GB')}
            </p>

            <div className="mt-4 flex items-center space-x-2">
              <button 
                type="button"
                onClick={() => alert(`Simulated downloading: ${document.file_name}`)}
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 px-3.5 py-1.5 rounded-lg border border-slate-300 shadow-sm transition-all"
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                <span>Download Scan</span>
              </button>
            </div>
          </div>

          {/* Verification Status & Details */}
          <div className="grid grid-cols-2 gap-4 text-xs mb-6">
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-slate-500 block font-medium">Compliance Check</span>
              <span className="font-bold text-slate-800 mt-0.5 block">Anti-Money Laundering Tier 1</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-slate-500 block font-medium">Current Status</span>
              <span className={`font-bold capitalize mt-0.5 block ${
                document.status === 'verified' ? 'text-emerald-600' :
                document.status === 'rejected' ? 'text-rose-600' : 'text-amber-600'
              }`}>
                {document.status.replace('_', ' ')}
              </span>
            </div>
          </div>

          {/* Rejection Note Form */}
          {showRejectForm ? (
            <div className="space-y-3 bg-rose-50 border border-rose-200 p-4 rounded-xl mb-4">
              <label className="block text-xs font-bold text-rose-900">Specify Rejection Reason (sent to client)</label>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="e.g. Document image is blurry or expired. Please upload a clear color scan of your unexpired passport."
                rows={2}
                className="w-full text-xs p-2.5 rounded-lg border border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
              />
              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => setShowRejectForm(false)}
                  className="text-xs font-semibold text-slate-600 px-3 py-1.5"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmReject}
                  className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-1.5 rounded-lg transition-all"
                >
                  Confirm Rejection & Notify Client
                </button>
              </div>
            </div>
          ) : null}

          {/* Action Footer */}
          {!showRejectForm && (
            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                onClick={() => setShowRejectForm(true)}
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-rose-200 text-rose-700 bg-rose-50 hover:bg-rose-100 text-xs font-bold transition-colors"
              >
                <XCircle className="w-4 h-4" />
                <span>Reject & Request Re-upload</span>
              </button>

              <button
                onClick={handleConfirmVerify}
                className="inline-flex items-center space-x-1.5 px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve & Verify Document</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};