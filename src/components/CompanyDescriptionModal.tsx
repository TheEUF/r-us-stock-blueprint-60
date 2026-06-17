import React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CompanyDescriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  companyName: string;
  description: string;
  industry: string;
}

export const CompanyDescriptionModal: React.FC<CompanyDescriptionModalProps> = ({
  isOpen,
  onClose,
  companyName,
  description,
  industry
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div 
        className="bg-white rounded-lg w-full max-w-2xl mx-4 max-h-[80vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">公司簡介</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-gray-600 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          <p className="text-base text-gray-900 leading-relaxed whitespace-pre-wrap">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompanyDescriptionModal;

