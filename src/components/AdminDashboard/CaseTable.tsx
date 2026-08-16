import React, { useState } from 'react';
import { 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  FileText, 
  ShieldCheck 
} from 'lucide-react';
import type { CaseWithRelations, IntakeDocument } from '../../types/intake';

interface CaseTableProps {
  cases: CaseWithRelations[];
  onSelectDocument: (currentCase: CaseWithRelations, doc: IntakeDocument) => void;
  onApproveCase: (caseId: string) => void;
}

export const CaseTable: React.FC<CaseTableProps> = ({
  cases,
  onSelectDocument,
  onApproveCase
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredCases = cases.filter((c) => {
    const matchesSearch = 
      c.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.case_reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.matter_type.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      
      {/* Header and Filters */}
      <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Client Intake Pipeline</h3>
          <p className="text-xs text-slate-500 mt-0.5">Filter, audit KYC/AML documents, and grant formal matter clearance.</p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search client or case ref..."
              className="pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white w-48 sm:w-60"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs font-semibold py-1.5 px-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          >
            <option value="all">All Statuses</option>
            <option value="in_review">Pending Review</option>
            <option value="action_required">Action Required</option>
            <option value="approved">Approved & Cleared</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3.5 px-5">Client & Matter</th>
              <th className="py-3.5 px-5">Matter Type</th>
              <th className="py-3.5 px-5">Progress</th>
              <th className="py-3.5 px-5">Documents & Verification</th>
              <th className="py-3.5 px-5">Status</th>
              <th className="py-3.5 px-5 text-right">Clearance Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {filteredCases.map((c) => {
              return (
                <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                  
                  {/* Client & Reference */}
                  <td className="py-4 px-5">
                    <p className="font-bold text-slate-900">{c.client_name}</p>
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">{c.case_reference}</p>
                    <p className="text-[11px] text-slate-500">{c.client_email}</p>
                  </td>

                  {/* Matter Type */}
                  <td className="py-4 px-5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-800 border border-slate-200">
                      {c.matter_type}
                    </span>
                    {c.intake_data?.transaction_value_gbp && (
                      <p className="text-[11px] text-slate-500 font-mono mt-1">
                        £{Number(c.intake_data.transaction_value_gbp).toLocaleString('en-GB')}
                      </p>
                    )}
                  </td>

                  {/* Progress */}
                  <td className="py-4 px-5">
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-indigo-600 h-1.5 rounded-full"
                          style={{ width: `${c.progress_percentage}%` }}
                        />
                      </div>
                      <span className="font-bold text-[11px] text-slate-700">{c.progress_percentage}%</span>
                    </div>
                  </td>

                  {/* Documents */}
                  <td className="py-4 px-5">
                    <div className="flex flex-wrap gap-1.5">
                      {c.documents.map((doc) => (
                        <button
                          key={doc.id}
                          onClick={() => onSelectDocument(c, doc)}
                          className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-semibold border transition-all ${
                            doc.status === 'verified'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                              : doc.status === 'rejected'
                              ? 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                              : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                          }`}
                          title={`Click to review: ${doc.document_type}`}
                        >
                          <FileText className="w-3 h-3" />
                          <span className="truncate max-w-[90px]">{doc.document_type.split(' ')[0]}</span>
                        </button>
                      ))}
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-4 px-5">
                    {c.status === 'approved' && (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Approved</span>
                      </span>
                    )}
                    {c.status === 'in_review' && (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                        <Clock className="w-3 h-3 text-amber-600" />
                        <span>In Review</span>
                      </span>
                    )}
                    {c.status === 'action_required' && (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                        <AlertCircle className="w-3 h-3 text-rose-600" />
                        <span>Action Required</span>
                      </span>
                    )}
                  </td>

                  {/* Action */}
                  <td className="py-4 px-5 text-right">
                    {c.status !== 'approved' ? (
                      <button
                        onClick={() => onApproveCase(c.id)}
                        className="inline-flex items-center space-x-1 bg-slate-900 hover:bg-slate-800 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-all shadow-sm"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Approve Matter</span>
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400 font-medium">Cleared for Retainer</span>
                    )}
                  </td>

                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};