import React from 'react';
import { 
  Users, 
  Clock, 
  CheckCircle2, 
  ShieldAlert 
} from 'lucide-react';
import type { CaseWithRelations } from '../../types/intake';

interface PipelineStatsProps {
  cases: CaseWithRelations[];
}

export const PipelineStats: React.FC<PipelineStatsProps> = ({ cases }) => {
  const total = cases.length;
  const inReview = cases.filter((c) => c.status === 'in_review').length;
  const actionRequired = cases.filter((c) => c.status === 'action_required').length;
  const verifiedOrApproved = cases.filter((c) => c.status === 'verified' || c.status === 'approved').length;

  const totalValueGbp = cases.reduce((acc, c) => {
    const val = c.intake_data?.transaction_value_gbp || 0;
    return acc + Number(val);
  }, 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Active Pipeline */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Active Matters</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">{total} Cases</h3>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">
            Pipeline: £{(totalValueGbp / 1_000_000).toFixed(2)}M GBP
          </p>
        </div>
        <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
          <Users className="w-6 h-6" />
        </div>
      </div>

      {/* In Review */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-600">Pending Review</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">{inReview}</h3>
          <p className="text-[11px] text-amber-600 mt-1 font-medium">Awaiting compliance audit</p>
        </div>
        <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
          <Clock className="w-6 h-6" />
        </div>
      </div>

      {/* Action Required */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-rose-600">Action Required</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">{actionRequired}</h3>
          <p className="text-[11px] text-rose-600 mt-1 font-medium">Rejected / Re-upload needed</p>
        </div>
        <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
          <ShieldAlert className="w-6 h-6" />
        </div>
      </div>

      {/* Cleared & Engaged */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">AML Cleared</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">{verifiedOrApproved}</h3>
          <p className="text-[11px] text-emerald-600 mt-1 font-medium">Engagement ready</p>
        </div>
        <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};