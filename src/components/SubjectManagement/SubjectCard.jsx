import React from 'react';
import { FiFolder, FiTrash2, FiChevronRight } from 'react-icons/fi';

const SubjectCard = ({ subject, isSelected, onClick, onDelete, topicsCount }) => {
  return (
    <div 
      className={`flex items-center gap-4 p-4 rounded-2xl border-l-[6px] cursor-pointer transition-all ${
        isSelected ? 'bg-peacockGreen/5 shadow-sm' : 'bg-white hover:bg-gray-50 border-transparent'
      } group`}
      onClick={onClick}
      style={{ borderLeftColor: subject.color }}
    >
      <div 
        className="w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-transform group-hover:scale-105" 
        style={{ backgroundColor: `${subject.color}15`, color: subject.color }}
      >
        <FiFolder />
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-gray-800">{subject.name}</h4>
        <p className="text-xs text-gray-500 mt-0.5">{topicsCount} Topics</p>
      </div>
      <div className="flex items-center gap-2">
        <FiChevronRight className={`text-xl transition-transform ${isSelected ? 'text-gray-800 translate-x-1' : 'text-gray-300'}`} />
        <button 
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all focus:opacity-100" 
          onClick={(e) => { 
            e.stopPropagation(); 
            onDelete(subject.id); 
          }}
          title="Delete Subject"
        >
          <FiTrash2 />
        </button>
      </div>
    </div>
  );
};

export default SubjectCard;
