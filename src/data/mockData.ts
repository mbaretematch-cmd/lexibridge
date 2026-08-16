import type { CaseWithRelations } from '../types/intake';

export const initialCases: CaseWithRelations[] = [
  {
    id: 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
    case_reference: 'LB-2026-0041',
    client_name: 'Elena Rostova',
    client_email: 'elena.rostova@chelseafinance.co.uk',
    client_phone: '+44 20 7946 0912',
    matter_type: 'Commercial Property',
    status: 'in_review',
    risk_level: 'low',
    progress_percentage: 75,
    assigned_solicitor: 'Stuart Partner',
    created_at: '2026-08-10T14:32:00Z',
    updated_at: '2026-08-14T09:15:00Z',
    intake_data: {
      entity_type: 'Private Limited Company',
      company_number: '12894012',
      property_address: '42 Berkeley Square, Mayfair, London W1J 5AW',
      transaction_value_gbp: 1850000,
      completion_deadline: '2026-10-15',
      source_of_funds_country: 'United Kingdom',
      politically_exposed_person: false
    },
    documents: [
      {
        id: 'doc-101',
        intake_id: 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
        document_type: 'Passport / Photo ID',
        file_name: 'E_Rostova_Passport_2026.pdf',
        file_size_kb: 2450,
        file_url: 'https://example.com/docs/e_rostova_passport.pdf',
        status: 'verified',
        verified_by: 'Stuart Partner',
        uploaded_at: '2026-08-11T10:20:00Z',
        reviewed_at: '2026-08-12T11:45:00Z'
      },
      {
        id: 'doc-102',
        intake_id: 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
        document_type: 'Proof of Address (Utility Bill)',
        file_name: 'Council_Tax_Bill_Jan2026.pdf',
        file_size_kb: 1180,
        file_url: 'https://example.com/docs/council_tax_2026.pdf',
        status: 'uploaded',
        uploaded_at: '2026-08-12T16:05:00Z'
      },
      {
        id: 'doc-103',
        intake_id: 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
        document_type: 'Source of Funds Statement',
        file_name: 'Barclays_Commercial_Statement_Q2.pdf',
        file_size_kb: 3890,
        file_url: 'https://example.com/docs/barclays_q2.pdf',
        status: 'verified',
        verified_by: 'Stuart Partner',
        uploaded_at: '2026-08-11T10:25:00Z',
        reviewed_at: '2026-08-12T11:50:00Z'
      }
    ],
    audit_logs: [
      {
        id: 'log-001',
        intake_id: 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
        action: 'Case Created',
        performed_by: 'Client Portal',
        details: 'Client submitted online onboarding form',
        timestamp: '2026-08-10T14:32:00Z'
      },
      {
        id: 'log-002',
        intake_id: 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
        action: 'Document Approved',
        performed_by: 'Stuart Partner',
        details: 'Passport / Photo ID marked as verified',
        timestamp: '2026-08-12T11:45:00Z'
      },
      {
        id: 'log-003',
        intake_id: 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
        action: 'Document Approved',
        performed_by: 'Stuart Partner',
        details: 'Source of Funds Statement marked as verified',
        timestamp: '2026-08-12T11:50:00Z'
      }
    ]
  },
  {
    id: 'b2c3d4e5-f6a7-4b6c-9d0e-1f2a3b4c5d6e',
    case_reference: 'LB-2026-0042',
    client_name: 'Marcus Vance',
    client_email: 'marcus@vancetech.io',
    client_phone: '+44 161 496 0381',
    matter_type: 'Corporate Governance',
    status: 'action_required',
    risk_level: 'medium',
    progress_percentage: 50,
    assigned_solicitor: 'Stuart Partner',
    created_at: '2026-08-12T09:10:00Z',
    updated_at: '2026-08-14T14:00:00Z',
    intake_data: {
      entity_type: 'Tech Startup Holding',
      company_number: '14902184',
      property_address: 'Spinningfields Enterprise Hub, Manchester M3 3EB',
      transaction_value_gbp: 450000,
      completion_deadline: '2026-09-30',
      source_of_funds_country: 'United Kingdom',
      politically_exposed_person: false
    },
    documents: [
      {
        id: 'doc-201',
        intake_id: 'b2c3d4e5-f6a7-4b6c-9d0e-1f2a3b4c5d6e',
        document_type: 'Passport / Photo ID',
        file_name: 'M_Vance_Drivers_Licence.jpg',
        file_size_kb: 3400,
        file_url: 'https://example.com/docs/m_vance_license.jpg',
        status: 'rejected',
        rejection_reason: 'Document expired in May 2026. Please upload a valid unexpired passport or photo ID.',
        verified_by: 'Stuart Partner',
        uploaded_at: '2026-08-12T09:30:00Z',
        reviewed_at: '2026-08-13T10:15:00Z'
      },
      {
        id: 'doc-202',
        intake_id: 'b2c3d4e5-f6a7-4b6c-9d0e-1f2a3b4c5d6e',
        document_type: 'Corporate Articles of Association',
        file_name: 'VanceTech_Articles_Signed.pdf',
        file_size_kb: 5120,
        file_url: 'https://example.com/docs/vancetech_articles.pdf',
        status: 'verified',
        verified_by: 'Stuart Partner',
        uploaded_at: '2026-08-12T09:35:00Z',
        reviewed_at: '2026-08-13T10:20:00Z'
      }
    ],
    audit_logs: [
      {
        id: 'log-101',
        intake_id: 'b2c3d4e5-f6a7-4b6c-9d0e-1f2a3b4c5d6e',
        action: 'Case Created',
        performed_by: 'Client Portal',
        details: 'Client submitted online onboarding form',
        timestamp: '2026-08-12T09:10:00Z'
      },
      {
        id: 'log-102',
        intake_id: 'b2c3d4e5-f6a7-4b6c-9d0e-1f2a3b4c5d6e',
        action: 'Document Rejected',
        performed_by: 'Stuart Partner',
        details: 'Photo ID rejected due to expiration date',
        timestamp: '2026-08-13T10:15:00Z'
      }
    ]
  },
  {
    id: 'c3d4e5f6-a7b8-4c7d-0e1f-2a3b4c5d6e7f',
    case_reference: 'LB-2026-0043',
    client_name: 'Arthur Pendelton',
    client_email: 'arthur.p@pendeltonestates.com',
    client_phone: '+44 117 496 0192',
    matter_type: 'Residential Conveyancing',
    status: 'approved',
    risk_level: 'low',
    progress_percentage: 100,
    assigned_solicitor: 'Stuart Partner',
    created_at: '2026-08-08T11:00:00Z',
    updated_at: '2026-08-13T16:30:00Z',
    intake_data: {
      entity_type: 'Individual Purchaser',
      property_address: '14 Clifton Down Road, Bristol BS8 4AQ',
      transaction_value_gbp: 725000,
      completion_deadline: '2026-09-15',
      source_of_funds_country: 'United Kingdom',
      politically_exposed_person: false
    },
    documents: [
      {
        id: 'doc-301',
        intake_id: 'c3d4e5f6-a7b8-4c7d-0e1f-2a3b4c5d6e7f',
        document_type: 'Passport / Photo ID',
        file_name: 'Arthur_Pendelton_Passport.pdf',
        file_size_kb: 1980,
        status: 'verified',
        verified_by: 'Stuart Partner',
        uploaded_at: '2026-08-08T11:15:00Z',
        reviewed_at: '2026-08-09T08:30:00Z'
      },
      {
        id: 'doc-302',
        intake_id: 'c3d4e5f6-a7b8-4c7d-0e1f-2a3b4c5d6e7f',
        document_type: 'Proof of Address (Utility Bill)',
        file_name: 'British_Gas_Statement_July2026.pdf',
        file_size_kb: 950,
        status: 'verified',
        verified_by: 'Stuart Partner',
        uploaded_at: '2026-08-08T11:20:00Z',
        reviewed_at: '2026-08-09T08:35:00Z'
      },
      {
        id: 'doc-303',
        intake_id: 'c3d4e5f6-a7b8-4c7d-0e1f-2a3b4c5d6e7f',
        document_type: 'Source of Funds Statement',
        file_name: 'HSBC_Bank_Statement_6M.pdf',
        file_size_kb: 4120,
        status: 'verified',
        verified_by: 'Stuart Partner',
        uploaded_at: '2026-08-08T11:25:00Z',
        reviewed_at: '2026-08-09T08:40:00Z'
      },
      {
        id: 'doc-304',
        intake_id: 'c3d4e5f6-a7b8-4c7d-0e1f-2a3b4c5d6e7f',
        document_type: 'Signed Engagement Letter',
        file_name: 'Signed_Engagement_LB0043.pdf',
        file_size_kb: 1450,
        status: 'verified',
        verified_by: 'Stuart Partner',
        uploaded_at: '2026-08-10T14:00:00Z',
        reviewed_at: '2026-08-10T15:10:00Z'
      }
    ],
    audit_logs: [
      {
        id: 'log-201',
        intake_id: 'c3d4e5f6-a7b8-4c7d-0e1f-2a3b4c5d6e7f',
        action: 'Case Approved',
        performed_by: 'Stuart Partner',
        details: 'All AML and identity verifications completed. Case approved for formal engagement.',
        timestamp: '2026-08-13T16:30:00Z'
      }
    ]
  }
];