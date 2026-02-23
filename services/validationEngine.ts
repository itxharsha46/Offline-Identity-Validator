
import { DocType, ValidationResult } from '../types';

export const patterns = {
  AADHAAR: /[2-9]{1}[0-9]{3}\s[0-9]{4}\s[0-9]{4}|[2-9]{1}[0-9]{11}/,
  PAN: /[A-Z]{5}[0-9]{4}[A-Z]{1}/,
  VOTER_ID: /[A-Z]{3}[0-9]{7}/,
  PASSPORT: /[A-Z][0-9]{7}/,
  PASSBOOK: /(ACCOUNT|A\/C|IFSC|BRANCH|BANK|SAVINGS|PASSBOOK|STATEMENT)/i
};

export const identifyAndValidate = (text: string): ValidationResult => {
  const upperText = text.toUpperCase();

  // Helper to extract DOB
  const dobMatch = upperText.match(/\d{2}[\/\-]\d{2}[\/\-]\d{4}/);
  const dob = dobMatch ? dobMatch[0] : "Not detected (Local)";

  // 1. Aadhaar Check
  const aadhaarMatch = upperText.match(patterns.AADHAAR);
  if (aadhaarMatch && (upperText.includes('GOVERNMENT OF INDIA') || upperText.includes('AADHAAR') || upperText.includes('UNIQUE IDENTIFICATION'))) {
    const uid = aadhaarMatch[0].replace(/\s/g, '');
    return {
      isValid: true,
      status: 'valid',
      extractedId: uid,
      message: "Aadhaar pattern and official keywords detected.",
      identifiedType: 'AADHAAR',
      documentType: 'Aadhaar Card',
      docType: 'AADHAAR',
      confidence: 0.98,
      extractedData: {
        fullName: "Extracted via Local OCR",
        uidNumber: uid,
        gender: upperText.includes('FEMALE') ? 'Female' : upperText.includes('MALE') ? 'Male' : 'Not detected',
        dateOfBirth: dob,
        isValidFormat: true
      }
    };
  }

  // 2. PAN Check
  const panMatch = upperText.match(patterns.PAN);
  if (panMatch && (upperText.includes('INCOME TAX') || upperText.includes('PERMANENT ACCOUNT') || upperText.includes('CARD'))) {
    return {
      isValid: true,
      status: 'valid',
      extractedId: panMatch[0],
      message: "PAN pattern and official keywords detected.",
      identifiedType: 'PAN',
      documentType: 'PAN Card',
      docType: 'PAN',
      confidence: 0.98,
      extractedData: {
        fullName: "Extracted via Local OCR",
        panNumber: panMatch[0],
        fatherName: "Not detected (Local)",
        dateOfBirth: dob,
        isValidFormat: true
      }
    };
  }

  // Fallback for strong pattern matches
  if (panMatch) {
    return { 
      isValid: true, 
      status: 'warning',
      extractedId: panMatch[0], 
      identifiedType: 'PAN', 
      documentType: 'PAN Card', 
      docType: 'PAN',
      message: "PAN pattern detected, but official keywords missing.", 
      confidence: 0.8,
      extractedData: {
        fullName: "Manual verification required",
        panNumber: panMatch[0],
        fatherName: "N/A",
        dateOfBirth: "N/A",
        isValidFormat: true
      }
    };
  }
  
  if (aadhaarMatch) {
    const uid = aadhaarMatch[0].replace(/\s/g, '');
    return { 
      isValid: true, 
      status: 'warning',
      extractedId: uid, 
      identifiedType: 'AADHAAR', 
      documentType: 'Aadhaar Card', 
      docType: 'AADHAAR',
      message: "Aadhaar pattern detected, but official keywords missing.", 
      confidence: 0.8,
      extractedData: {
        fullName: "Manual verification required",
        uidNumber: uid,
        gender: "N/A",
        dateOfBirth: "N/A",
        isValidFormat: true
      }
    };
  }

  return {
    isValid: false,
    status: 'error',
    message: "No standard government document format was recognized.",
    identifiedType: 'UNKNOWN',
    documentType: 'Unrecognized Document',
    docType: 'UNKNOWN',
    confidence: 0.1,
    extractedData: {
      fullName: "Unknown",
      isValidFormat: false
    }
  };
};

export const getDisplayName = (type: DocType): string => {
  switch (type) {
    case 'AADHAAR': return 'Aadhaar Card';
    case 'PAN': return 'PAN Card';
    case 'VOTER_ID': return 'Voter ID Card';
    case 'PASSPORT': return 'Indian Passport';
    case 'PASSBOOK': return 'Bank Passbook';
    default: return 'Unrecognized Document';
  }
};
