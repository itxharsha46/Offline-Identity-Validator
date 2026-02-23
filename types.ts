
export type DocType = 'AADHAAR' | 'PAN' | 'VOTER_ID' | 'PASSPORT' | 'PASSBOOK' | 'UNKNOWN';

// Fix: Added missing PANDetails interface for validation results
export interface PANDetails {
  fullName: string;
  panNumber: string;
  fatherName: string;
  dateOfBirth: string;
  isValidFormat: boolean;
}

// Fix: Added missing AadhaarDetails interface for validation results
export interface AadhaarDetails {
  fullName: string;
  uidNumber: string;
  gender: string;
  dateOfBirth: string;
  isValidFormat: boolean;
}

// Fix: Updated ValidationResult to include properties used in ValidationResult.tsx
export interface ValidationResult {
  isValid: boolean;
  status?: 'valid' | 'warning' | 'error';
  extractedData?: PANDetails | AadhaarDetails | any;
  docType?: string;
  extractedId?: string;
  identifiedType: DocType;
  documentType: string;
  message: string;
  confidence: number;
}

// Fix: Added missing AppStatus enum used in App.tsx
export enum AppStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT'
}
