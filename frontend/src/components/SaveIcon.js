import React from 'react';

const SaveIcon = ({ className = "w-5 h-5", onClick, disabled = false }) => {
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
        d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" 
      />
    </svg>
  );
};

export default SaveIcon; 