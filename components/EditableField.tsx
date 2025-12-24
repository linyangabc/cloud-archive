
import React, { useState } from 'react';
import { Edit3 } from 'lucide-react';

interface EditableFieldProps {
  value: string;
  onSave: (val: string) => void;
  className?: string;
  isMultiline?: boolean;
}

const EditableField: React.FC<EditableFieldProps> = ({ value, onSave, className = "", isMultiline = false }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [temp, setTemp] = useState(value);

  const handleBlur = () => {
    setIsEditing(false);
    onSave(temp);
  };

  if (isEditing) {
    return (
      <div className="relative w-full">
        {isMultiline ? (
          <textarea 
            autoFocus 
            className={`w-full bg-white/70 backdrop-blur-lg p-6 rounded-[2rem] border border-blue-200 outline-none shadow-xl transition-all ${className}`}
            value={temp} 
            onChange={e => setTemp(e.target.value)}
            onBlur={handleBlur}
            rows={4}
          />
        ) : (
          <input 
            autoFocus 
            className={`w-full bg-white/70 backdrop-blur-lg px-6 py-3 rounded-full border border-blue-200 outline-none shadow-xl transition-all ${className}`}
            value={temp} 
            onChange={e => setTemp(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={(e) => e.key === 'Enter' && handleBlur()}
          />
        )}
      </div>
    );
  }

  return (
    <div 
      onClick={() => setIsEditing(true)} 
      className={`group relative cursor-text transition-all hover:bg-black/[0.02] rounded-xl p-2 -m-2 ${className}`}
    >
      {value}
      <Edit3 
        size={14} 
        className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-30 transition-opacity" 
      />
    </div>
  );
};

export default EditableField;
