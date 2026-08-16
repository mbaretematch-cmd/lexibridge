import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { StatusTracker } from './components/ClientPortal/StatusTracker';
import { DocumentUpload } from './components/ClientPortal/DocumentUpload';
import { IntakeWizard } from './components/ClientPortal/IntakeWizard';
import { PipelineStats } from './components/AdminDashboard/PipelineStats';
import { CaseTable } from './components/AdminDashboard/CaseTable';
import { DocumentModal } from './components/AdminDashboard/DocumentModal';
import { initialCases } from './data/mockData';
import type { CaseWithRelations, DocumentType, IntakeDocument, MatterType } from './types/intake';
import { supabase, isSupabaseConfigured } from './lib/supabase';

export function App() {
  const [activeView, setActiveView] = useState<'client' | 'admin'>('client');
  const [cases, setCases] = useState<CaseWithRelations[]>(initialCases);
  const [selectedCaseId, setSelectedCaseId] = useState<string>(initialCases[0].id);
  const [activeModalDoc, setActiveModalDoc] = useState<{
    currentCase: CaseWithRelations;
    document: IntakeDocument;
  } | null>(null);

  // Load from Supabase only if real credentials exist, otherwise rely purely on mock data
  useEffect(() => {
    if (!isSupabaseConfigured) {
      return;
    }

    async function loadData() {
      try {
        const { data: dbIntakes, error: intakesErr } = await supabase
          .from('lexibridge_intakes')
          .select('*');

        const { data: dbDocs, error: docsErr } = await supabase
          .from('lexibridge_documents')
          .select('*');

        if (dbIntakes && dbIntakes.length > 0 && !intakesErr) {
          const merged: CaseWithRelations[] = dbIntakes.map((c: any) => ({
            ...c,
            documents: dbDocs ? dbDocs.filter((d: any) => d.intake_id === c.id) : [],
            audit_logs: []
          }));
          setCases(merged);
          setSelectedCaseId(merged[0].id);
        }
      } catch (err) {
        console.warn('Falling back to local mock data:', err);
      }
    }

    loadData();
  }, []);

  const activeClientCase = cases.find((c) => c.id === selectedCaseId) || cases[0];

  // Document upload handler
  const handleUploadDocument = (type: DocumentType, fileName: string, sizeKb: number) => {
    const newDoc: IntakeDocument = {
      id: `doc-${Date.now()}`,
      intake_id: activeClientCase.id,
      document_type: type,
      file_name: fileName,
      file_size_kb: sizeKb,
      status: 'uploaded',
      uploaded_at: new Date().toISOString()
    };

    setCases((prev) =>
      prev.map((c) => {
        if (c.id === activeClientCase.id) {
          const filteredDocs = c.documents.filter((d) => d.document_type !== type);
          return {
            ...c,
            documents: [...filteredDocs, newDoc],
            status: 'in_review',
            progress_percentage: Math.min(c.progress_percentage + 20, 90)
          };
        }
        return c;
      })
    );
  };

  // Document remove handler
  const handleRemoveDocument = (docId: string) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id === activeClientCase.id) {
          return {
            ...c,
            documents: c.documents.filter((d) => d.id !== docId)
          };
        }
        return c;
      })
    );
  };

  // Form submission handler
  const handleIntakeSubmit = (formData: {
    client_name: string;
    client_email: string;
    client_phone: string;
    matter_type: MatterType;
    intake_data: Record<string, any>;
  }) => {
    const newCaseId = `lb-${Date.now()}`;
    const newCase: CaseWithRelations = {
      id: newCaseId,
      case_reference: `LB-2026-00${cases.length + 42}`,
      client_name: formData.client_name,
      client_email: formData.client_email,
      client_phone: formData.client_phone,
      matter_type: formData.matter_type,
      status: 'submitted',
      risk_level: 'low',
      progress_percentage: 25,
      assigned_solicitor: 'Stuart Partner',
      intake_data: formData.intake_data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      documents: [],
      audit_logs: [
        {
          id: `log-${Date.now()}`,
          intake_id: newCaseId,
          action: 'Matter Submitted',
          performed_by: 'Client Portal',
          details: 'Online client onboarding wizard completed',
          timestamp: new Date().toISOString()
        }
      ]
    };

    setCases((prev) => [newCase, ...prev]);
    setSelectedCaseId(newCaseId);
    alert(`Case ${newCase.case_reference} created successfully! You can now upload verification documents.`);
  };

  // Verify document handler (Admin)
  const handleVerifyDocument = (caseId: string, docId: string) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id === caseId) {
          const updatedDocs = c.documents.map((d) =>
            d.id === docId ? { ...d, status: 'verified' as const, verified_by: 'Stuart Partner' } : d
          );
          const allVerified = updatedDocs.every((d) => d.status === 'verified');
          return {
            ...c,
            documents: updatedDocs,
            status: allVerified ? ('verified' as const) : c.status,
            progress_percentage: allVerified ? 100 : Math.max(c.progress_percentage, 75)
          };
        }
        return c;
      })
    );
  };

  // Reject document handler (Admin)
  const handleRejectDocument = (caseId: string, docId: string, reason: string) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id === caseId) {
          const updatedDocs = c.documents.map((d) =>
            d.id === docId ? { ...d, status: 'rejected' as const, rejection_reason: reason } : d
          );
          return {
            ...c,
            documents: updatedDocs,
            status: 'action_required' as const,
            progress_percentage: Math.max(c.progress_percentage - 20, 30)
          };
        }
        return c;
      })
    );
  };

  // Approve entire case (Admin)
  const handleApproveCase = (caseId: string) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id === caseId) {
          return {
            ...c,
            status: 'approved' as const,
            progress_percentage: 100
          };
        }
        return c;
      })
    );
  };

  const pendingCount = cases.filter((c) => c.status === 'in_review' || c.status === 'action_required').length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <Navigation
        activeView={activeView}
        onViewChange={setActiveView}
        pendingCount={pendingCount}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeView === 'client' ? (
          <div>
            <StatusTracker
              status={activeClientCase.status}
              progressPercentage={activeClientCase.progress_percentage}
              caseReference={activeClientCase.case_reference}
            />

            <IntakeWizard onSubmit={handleIntakeSubmit} />

            <DocumentUpload
              documents={activeClientCase.documents}
              onUpload={handleUploadDocument}
              onRemove={handleRemoveDocument}
            />
          </div>
        ) : (
          <div>
            <PipelineStats cases={cases} />
            <CaseTable
              cases={cases}
              onSelectDocument={(currCase, doc) => setActiveModalDoc({ currentCase: currCase, document: doc })}
              onApproveCase={handleApproveCase}
            />
          </div>
        )}
      </main>

      {/* Document Review Modal */}
      {activeModalDoc && (
        <DocumentModal
          currentCase={activeModalDoc.currentCase}
          document={activeModalDoc.document}
          onClose={() => setActiveModalDoc(null)}
          onVerify={handleVerifyDocument}
          onReject={handleRejectDocument}
        />
      )}

      <footer className="border-t border-slate-200 bg-white py-6 mt-12 text-center text-xs text-slate-500">
        <p>© 2026 LexiBridge Enterprise Compliance & Client Intake. Built for legal, property & accounting practices.</p>
      </footer>
    </div>
  );
}

export default App;