
import React from 'react';
import { ValidationResult as ResultType, PANDetails, AadhaarDetails } from '../types';

interface Props {
  result: ResultType;
}

const ValidationResult: React.FC<Props> = ({ result }) => {
  const { status, extractedData, message, docType } = result;
  
  const isValid = status === 'valid';
  const isWarning = status === 'warning';

  if (!extractedData) return null;

  const isPan = docType === 'PAN';
  const pan = isPan ? extractedData as PANDetails : null;
  const aadhaar = !isPan ? extractedData as AadhaarDetails : null;

  const formatAadhaar = (uid: string) => {
    return uid.replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3');
  };

  return (
    <div className={`mt-8 rounded-2xl border p-6 overflow-hidden transition-all duration-500 animate-in fade-in slide-in-from-bottom-4 ${
      isValid ? 'bg-emerald-50 border-emerald-200' : isWarning ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200'
    }`}>
      <div className="flex items-start gap-4 mb-6">
        <div className={`p-3 rounded-full shrink-0 ${
          isValid ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' : isWarning ? 'bg-amber-500 text-white shadow-lg shadow-amber-200' : 'bg-red-500 text-white shadow-lg shadow-red-200'
        }`}>
          {isValid ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          ) : isWarning ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
          )}
        </div>
        <div>
          <h2 className={`text-xl font-bold ${
            isValid ? 'text-emerald-900' : isWarning ? 'text-amber-900' : 'text-red-900'
          }`}>
            {isValid ? `${docType} Verified` : isWarning ? 'Manual Review Needed' : 'Validation Failed'}
          </h2>
          <p className={`text-sm mt-1 font-medium ${
            isValid ? 'text-emerald-700' : isWarning ? 'text-amber-700' : 'text-red-700'
          }`}>
            {message}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* ID Number Section */}
        <div className="bg-white/60 p-4 rounded-xl shadow-sm border border-slate-100">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            {isPan ? 'PAN Number' : 'Aadhaar UID'}
          </span>
          <p className="text-lg font-mono font-bold text-slate-800">
            {isPan ? pan?.panNumber : formatAadhaar(aadhaar?.uidNumber || '')}
          </p>
          <div className="mt-1">
             {(isPan ? pan?.isValidFormat : aadhaar?.isValidFormat) ? (
               <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">Checksum/Regex Match</span>
             ) : (
               <span className="text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-bold">Invalid Format</span>
             )}
          </div>
        </div>
        
        {/* Name Section */}
        <div className="bg-white/60 p-4 rounded-xl shadow-sm border border-slate-100">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</span>
          <p className="text-lg font-semibold text-slate-800">{extractedData.fullName}</p>
        </div>

        {/* Dynamic Field (Father's Name vs Gender) */}
        <div className="bg-white/60 p-4 rounded-xl shadow-sm border border-slate-100">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            {isPan ? "Father's Name" : "Gender"}
          </span>
          <p className="text-lg font-semibold text-slate-800">
            {isPan ? pan?.fatherName : aadhaar?.gender}
          </p>
        </div>

        {/* DOB Section */}
        <div className="bg-white/60 p-4 rounded-xl shadow-sm border border-slate-100">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Date of Birth</span>
          <p className="text-lg font-semibold text-slate-800">{extractedData.dateOfBirth}</p>
        </div>
      </div>

      {isValid && (
        <div className="mt-6 flex justify-end">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-bold transition-all shadow-md active:scale-95 flex items-center gap-2 group">
            <span>Generate KYC Certificate</span>
            <svg className="group-hover:translate-y-0.5 transition-transform" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default ValidationResult;
