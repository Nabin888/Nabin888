import React from 'react';

const HistoryIcon = ({ className = "w-5 h-5", onClick, disabled = false }) => {
  return (
    <svg 
      className={`${className} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:text-blue-600'} transition-colors`}
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
      onClick={!disabled ? onClick : undefined}
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth={2} 
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
      />
    </svg>
  );
};

export default HistoryIcon; 