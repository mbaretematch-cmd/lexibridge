export type MatterType =
  | 'Commercial Property'
  | 'Residential Conveyancing'
  | 'Corporate Governance'
  | 'Tax & Accounting Audit'
  | 'Estate Planning';

export type IntakeStatus =
  | 'draft'
  | 'submitted'
  | 'in_review'
  | 'action_required'
  | 'verified'
  | 'approved'
  | 'archived';

export type DocumentType =
  | 'Passport / Photo ID'
  | 'Proof of Address (Utility Bill)'
  | 'Source of Funds Statement'
  | 'Corporate Articles of Association'
  | 'Signed Engagement Letter';

export type DocumentStatus =
  | 'pending_upload'
  | 'uploaded'
  | 'verified'
  | 'rejected';

export type RiskLevel = 'low' | 'medium' | 'high';

export interface IntakeCase {
  id: string;
  case_reference: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  matter_type: MatterType;
  status: IntakeStatus;
  risk_level: RiskLevel;
  progress_percentage: number;
  assigned_solicitor: string;
  intake_data?: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface IntakeDocument {
  id: string;
  intake_id: string;
  document_type: DocumentType;
  file_name: string;
  file_size_kb: number;
  file_url?: string;
  status: DocumentStatus;
  rejection_reason?: string;
  verified_by?: string;
  uploaded_at: string;
  reviewed_at?: string;
}

export interface AuditLog {
  id: string;
  intake_id: string;
  action: string;
  performed_by: string;
  details: string;
  timestamp: string;
}

export interface CaseWithRelations extends IntakeCase {
  documents: IntakeDocument[];
  audit_logs: AuditLog[];
}