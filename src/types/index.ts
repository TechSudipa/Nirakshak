export interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'officer' | 'admin';
  badge_number?: string;
  department?: string;
}

export interface ExtractedEntities {
  people?: string[];
  locations?: string[];
  weapons?: string[];
  actions?: string[];
  crimeType?: string;
}

export interface IPCSection {
  section: string;
  title: string;
  description: string;
  confidence: number;
}

export interface Incident {
  id: string;
  user_id: string;
  incident_text: string;
  incident_type?: string;
  location?: string;
  extracted_entities: ExtractedEntities;
  suggested_ipc_sections: IPCSection[];
  risk_score: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: string;
  created_at: string;
}

export interface FIR {
  id: string;
  incident_id: string;
  user_id: string;
  fir_number: string;
  complainant_name?: string;
  complainant_address?: string;
  complainant_contact?: string;
  incident_summary?: string;
  ipc_sections: IPCSection[];
  location?: string;
  date_of_incident?: string;
  witness_details?: string;
  evidence_details?: string;
  officer_remarks?: string;
  status: string;
  created_at: string;
}

export interface LegalCase {
  id: string;
  case_title: string;
  case_number: string;
  summary: string;
  ipc_sections: string[];
  verdict: string;
  year: number;
}

export interface ChatMessage {
  id: string;
  user_id: string;
  message: string;
  response: string;
  created_at: string;
}

export type Page = 'landing' | 'dashboard' | 'fir-generator' | 'chat' | 'analytics' | 'settings';
