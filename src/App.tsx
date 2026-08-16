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

  // Fetch all cases and documents from Supabase on mount
  const fetchSupabaseData = async () => {
    if (!isSupabaseConfigured) return;

    try {
      const { data: dbIntakes, error: intakesErr } = await supabase
        .from('lexibridge_intakes')
        .select('*')
        .order('created_at', { ascending: false });

      const { data: dbDocs, error: docsErr } = await supabase
        .from('lexibridge_documents')
        .select('*');

      if (dbIntakes && dbIntakes.length > 0 && !intakesErr && !docsErr) {
        const merged: CaseWithRelations[] = dbIntakes.map((c: any) => ({
          ...c,
          documents: dbDocs ? dbDocs.filter((d: any) => d.intake_id === c.id) : [],
          audit_logs: []
        }));
        setCases(merged);
        setSelectedCaseId((prev) => (merged.some((m) => m.id === prev) ? prev : merged[0].id));
      }
    } catch (err) {
      console.warn('Falling back to local mock data:', err);
    }
  };

  useEffect(() => {
    fetchSupabaseData();
  }, []);

  const activeClientCase = cases.find((c) => c.id === selectedCaseId) || cases[0];

  // 1. Submit New Intake Case (Saves to Supabase lexibridge_intakes)
  const handleIntakeSubmit = async (formData: {
    client_name: string;
    client_email: string;
    client_phone: string;
    matter_type: MatterType;
    intake_data: Record<string, any>;
  }) => {
    const newCaseId = crypto.randomUUID();
    const caseRef = `LB-2026-00${cases.length + 42}`;

    const newCase: CaseWithRelations = {
      id: newCaseId,
      case_reference: caseRef,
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
          id: crypto.randomUUID(),
          intake_id: newCaseId,
          action: 'Matter Submitted',
          performed_by: 'Client Portal',
          details: 'Online client onboarding wizard completed',
          timestamp: new Date().toISOString()
        }
      ]
    };

    // Update screen immediately
    setCases((prev) => [newCase, ...prev]);
    setSelectedCaseId(newCaseId);

    // Save directly to Supabase
    if (isSupabaseConfigured) {
      const { error: intakeError } = await supabase.from('lexibridge_intakes').insert([
        {
          id: newCase.id,
          case_reference: newCase.case_reference,
          client_name: newCase.client_name,
          client_email: newCase.client_email,
          client_phone: newCase.client_phone,
          matter_type: newCase.matter_type,
          status: newCase.status,
          risk_level: newCase.risk_level,
          progress_percentage: newCase.progress_percentage,
          assigned_solicitor: newCase.assigned_solicitor,
          intake_data: newCase.intake_data
        }
      ]);

      if (intakeError) {
        console.error('Error inserting case into Supabase:', intakeError.message);
      }

      await supabase.from('lexibridge_audit_logs').insert([
        {
          id: crypto.randomUUID(),
          intake_id: newCase.id,
          action: 'Matter Submitted',
          performed_by: 'Client Portal',
          details: 'Online client onboarding wizard completed'
        }
      ]);
    }

    alert(`Case ${newCase.case_reference} created and saved to database! You can now upload verification documents.`);
  };

  // 2. Upload Document (Saves to Supabase lexibridge_documents)
  const handleUploadDocument = async (type: DocumentType, fileName: string, sizeKb: number) => {
    const newDocId = crypto.randomUUID();
    const newDoc: IntakeDocument = {
      id: newDocId,
      intake_id: activeClientCase.id,
      document_type: type,
      file_name: fileName,
      file_size_kb: sizeKb,
      status: 'uploaded',
      uploaded_at: new Date().toISOString()
    };

    const newProgress = Math.min(activeClientCase.progress_percentage + 20, 90);

    setCases((prev) =>
      prev.map((c) => {
        if (c.id === activeClientCase.id) {
          const filteredDocs = c.documents.filter((d) => d.document_type !== type);
          return {
            ...c,
            documents: [...filteredDocs, newDoc],
            status: 'in_review',
            progress_percentage: newProgress
          };
        }
        return c;
      })
    );

    if (isSupabaseConfigured) {
      await supabase.from('lexibridge_documents').insert([
        {
          id: newDoc.id,
          intake_id: newDoc.intake_id,
          document_type: newDoc.document_type,
          file_name: newDoc.file_name,
          file_size_kb: newDoc.file_size_kb,
          status: newDoc.status
        }
      ]);

      await supabase
        .from('lexibridge_intakes')
        .update({ status: 'in_review', progress_percentage: newProgress })
        .eq('id', activeClientCase.id);
    }
  };

  // 3. Remove Document (Deletes from Supabase lexibridge_documents)
  const handleRemoveDocument = async (docId: string) => {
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

    if (isSupabaseConfigured) {
      await supabase.from('lexibridge_documents').delete().eq('id', docId);
    }
  };

  // 4. Verify Document (Updates status in Supabase)
  const handleVerifyDocument = async (caseId: string, docId: string) => {
    let allVerified = false;
    let newProgress = 75;

    setCases((prev) =>
      prev.map((c) => {
        if (c.id === caseId) {
          const updatedDocs = c.documents.map((d) =>
            d.id === docId ? { ...d, status: 'verified' as const, verified_by: 'Stuart Partner' } : d
          );
          allVerified = updatedDocs.length > 0 && updatedDocs.every((d) => d.status === 'verified');
          newProgress = allVerified ? 100 : Math.max(c.progress_percentage, 75);

          return {
            ...c,
            documents: updatedDocs,
            status: allVerified ? ('verified' as const) : c.status,
            progress_percentage: newProgress
          };
        }
        return c;
      })
    );

    if (isSupabaseConfigured) {
      await supabase
        .from('lexibridge_documents')
        .update({
          status: 'verified',
          verified_by: 'Stuart Partner',
          reviewed_at: new Date().toISOString()
        })
        .eq('id', docId);

      if (allVerified) {
        await supabase
          .from('lexibridge_intakes')
          .update({ status: 'verified', progress_percentage: 100 })
          .eq('id', caseId);
      }
    }
  };

  // 5. Reject Document (Updates status and rejection reason in Supabase)
  const handleRejectDocument = async (caseId: string, docId: string, reason: string) => {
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

    if (isSupabaseConfigured) {
      await supabase
        .from('lexibridge_documents')
        .update({
          status: 'rejected',
          rejection_reason: reason,
          reviewed_at: new Date().toISOString()
        })
        .eq('id', docId);

      await supabase
        .from('lexibridge_intakes')
        .update({ status: 'action_required' })
        .eq('id', caseId);
    }
  };

  // 6. Approve Entire Matter (Updates intake status in Supabase)
  const handleApproveCase = async (caseId: string) => {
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

    if (isSupabaseConfigured) {
      await supabase
        .from('lexibridge_intakes')
        .update({ status: 'approved', progress_percentage: 100 })
        .eq('id', caseId);

      await supabase.from('lexibridge_audit_logs').insert([
        {
          id: crypto.randomUUID(),
          intake_id: caseId,
          action: 'Case Approved',
          performed_by: 'Stuart Partner',
          details: 'All AML and identity verifications completed. Case approved for formal engagement.'
        }
      ]);
    }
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