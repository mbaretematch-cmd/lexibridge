import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import type { IntakeStatus } from '../../types/intake';

interface StatusTrackerProps {
  status: IntakeStatus;
  progressPercentage: number;
  caseReference: string;
}

export const StatusTracker: React.FC<StatusTrackerProps> = ({
  status,
  progressPercentage,
  caseReference
}) => {
  const steps = [
    { title: 'Intake Submitted', desc: 'Case details recorded', completed: true },
    { title: 'Document Review', desc: 'Identity & compliance audit', completed: progressPercentage >= 50 },
    { title: 'Partner Clearance', desc: 'Legal verification', completed: progressPercentage >= 75 },
    { title: 'Engagement Active', desc: 'Matter opened', completed: status === 'approved' || progressPercentage === 100 }
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-slate-100 gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold tracking-wider uppercase text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
              Live Matter Status
            </span>
            <span className="text-xs text-slate-400 font-mono">Ref: {caseReference}</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-1">Client Onboarding Verification</h2>
        </div>

        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-xs text-slate-500 font-medium">Verification Progress</p>
            <p className="text-lg font-bold text-slate-900">{progressPercentage}% Complete</p>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-indigo-100 border-t-indigo-600 flex items-center justify-center font-bold text-xs text-indigo-700">
            {progressPercentage}%
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 h-2 rounded-full my-6 overflow-hidden">
        <div 
          className="bg-indigo-600 h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Step Indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step, idx) => (
          <div 
            key={idx} 
            className={`p-4 rounded-xl border transition-all ${
              step.completed 
                ? 'bg-indigo-50/40 border-indigo-200/80 text-slate-900' 
                : 'bg-slate-50/60 border-slate-200/60 text-slate-400'
            }`}
          >
            <div className="flex items-center space-x-2 mb-1.5">
              {step.completed ? (
                <CheckCircle2 className="w-4 h-4 text-indigo-600" />
              ) : (
                <Clock className="w-4 h-4 text-slate-400" />
              )}
              <span className={`text-xs font-bold ${step.completed ? 'text-indigo-950' : 'text-slate-500'}`}>
                Step 0{idx + 1}
              </span>
            </div>
            <p className={`text-sm font-semibold ${step.completed ? 'text-slate-900' : 'text-slate-600'}`}>
              {step.title}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};