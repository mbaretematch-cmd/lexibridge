import React, { useState } from 'react';
import { 
  Building2, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  PoundSterling, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2,
  FileSpreadsheet
} from 'lucide-react';
import type { MatterType } from '../../types/intake';

interface IntakeWizardProps {
  onSubmit: (formData: {
    client_name: string;
    client_email: string;
    client_phone: string;
    matter_type: MatterType;
    intake_data: Record<string, any>;
  }) => void;
}

const MATTER_TYPES: { type: MatterType; label: string; desc: string }[] = [
  { type: 'Commercial Property', label: 'Commercial Property', desc: 'Lease acquisition, purchase, development' },
  { type: 'Residential Conveyancing', label: 'Residential Conveyancing', desc: 'Freehold/leasehold purchase or sale' },
  { type: 'Corporate Governance', label: 'Corporate Governance', desc: 'Company incorporation, shareholder pacts' },
  { type: 'Tax & Accounting Audit', label: 'Tax & Compliance Audit', desc: 'Corporate tax structuring & filings' },
  { type: 'Estate Planning', label: 'Estate & Trust Planning', desc: 'Will drafting, probate, trust management' }
];

export const IntakeWizard: React.FC<IntakeWizardProps> = ({ onSubmit }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [matterType, setMatterType] = useState<MatterType>('Commercial Property');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [companyNumber, setCompanyNumber] = useState('');
  const [propertyAddress, setPropertyAddress] = useState('');
  const [transactionValue, setTransactionValue] = useState('1850000');
  const [completionDeadline, setCompletionDeadline] = useState('2026-11-30');
  const [pepDeclaration, setPepDeclaration] = useState(false);
  const [fundsSource, setFundsSource] = useState('UK Commercial Bank Reserves');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      client_name: fullName || 'Stuart Vance',
      client_email: email || 'stuart.vance@example.co.uk',
      client_phone: phone || '+44 20 7946 0192',
      matter_type: matterType,
      intake_data: {
        company_name: companyName,
        company_number: companyNumber,
        property_address: propertyAddress,
        transaction_value_gbp: Number(transactionValue) || 0,
        completion_deadline: completionDeadline,
        politically_exposed_person: pepDeclaration,
        funds_source: fundsSource
      }
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
      {/* Wizard Header */}
      <div className="bg-slate-900 px-6 py-5 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Step {currentStep} of 3</span>
          <h2 className="text-lg font-bold text-white">Client Matter Information & AML Onboarding</h2>
        </div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>SRA / AML Regulated Workflow</span>
        </div>
      </div>

      {/* Step Indicators */}
      <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50/50">
        <button
          type="button"
          onClick={() => setCurrentStep(1)}
          className={`py-3 px-4 text-xs font-bold border-r border-slate-200 flex items-center justify-center space-x-2 transition-colors ${
            currentStep === 1 ? 'bg-white text-indigo-600 border-b-2 border-b-indigo-600' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>1. Matter Type</span>
        </button>
        <button
          type="button"
          onClick={() => setCurrentStep(2)}
          className={`py-3 px-4 text-xs font-bold border-r border-slate-200 flex items-center justify-center space-x-2 transition-colors ${
            currentStep === 2 ? 'bg-white text-indigo-600 border-b-2 border-b-indigo-600' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>2. Entity & Matter Details</span>
        </button>
        <button
          type="button"
          onClick={() => setCurrentStep(3)}
          className={`py-3 px-4 text-xs font-bold flex items-center justify-center space-x-2 transition-colors ${
            currentStep === 3 ? 'bg-white text-indigo-600 border-b-2 border-b-indigo-600' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>3. AML & Declaration</span>
        </button>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="p-6">
        {currentStep === 1 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Select Practice Matter Category</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {MATTER_TYPES.map((mat) => (
                <div
                  key={mat.type}
                  onClick={() => setMatterType(mat.type)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    matterType === mat.type
                      ? 'border-indigo-600 bg-indigo-50/50 shadow-sm ring-1 ring-indigo-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className={`text-sm font-bold ${matterType === mat.type ? 'text-indigo-950' : 'text-slate-900'}`}>
                        {mat.label}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">{mat.desc}</p>
                    </div>
                    {matterType === mat.type && (
                      <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-all"
              >
                <span>Continue to Matter Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Client Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. e.vance@company.co.uk"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Direct Phone</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +44 20 7946 0912"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Registered Company Name (if applicable)</label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Kensington Capital Partners Ltd"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Companies House Reg Number</label>
                <div className="relative">
                  <FileSpreadsheet className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={companyNumber}
                    onChange={(e) => setCompanyNumber(e.target.value)}
                    placeholder="e.g. 14892019"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Property / Matter Address</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={propertyAddress}
                    onChange={(e) => setPropertyAddress(e.target.value)}
                    placeholder="e.g. 18 Grosvenor Gardens, Belgravia, London SW1W 0DH"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Transaction Value (£ GBP)</label>
                <div className="relative">
                  <PoundSterling className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="number"
                    value={transactionValue}
                    onChange={(e) => setTransactionValue(e.target.value)}
                    placeholder="1850000"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-4 py-2"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="inline-flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-all"
              >
                <span>Continue to Compliance Declaration</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-4">
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Anti-Money Laundering (AML) Compliance</h4>
              
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Origin / Source of Funds</label>
                <select
                  value={fundsSource}
                  onChange={(e) => setFundsSource(e.target.value)}
                  className="w-full py-2 px-3 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  <option value="UK Commercial Bank Reserves">UK Commercial Bank Account Reserves</option>
                  <option value="UK Residential Mortgage / Institutional Lender">UK Institutional Mortgage Lender</option>
                  <option value="Sale of Previous Commercial Asset">Sale of Previous Commercial Real Estate Asset</option>
                  <option value="Inheritance & Estate Drawdown">Inheritance / Private Family Trust</option>
                  <option value="International Wire Transfer">International Entity Capital Transfer</option>
                </select>
              </div>

              <label className="flex items-start space-x-3 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={pepDeclaration}
                  onChange={(e) => setPepDeclaration(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-xs text-slate-600 leading-relaxed">
                  I confirm that neither the primary beneficial owners nor directors are <strong>Politically Exposed Persons (PEPs)</strong>, subject to international financial sanctions, or under investigation for financial fraud.
                </span>
              </label>
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-4 py-2"
              >
                Back
              </button>
              <button
                type="submit"
                className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-6 py-2.5 rounded-lg shadow-md transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Submit Matter Onboarding Form</span>
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};