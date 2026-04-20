import React from 'react';

const RevisionCard = ({ task, subject }) => {
  const isRevision = task.status === 'Revision';
  
  return (
    <div className={`flex rounded-2xl overflow-hidden hover:translate-x-1 transition-transform border ${isRevision ? 'bg-softYellow/10 border-softYellow/30' : 'bg-gray-50/80 border-gray-100'}`}>
      <div className="w-1.5 shrink-0" style={{ backgroundColor: subject?.color || '#A7C7E7' }}></div>
      <div className="p-4 flex-1">
        <h4 className="font-semibold text-gray-800 mb-2 leading-tight">{task.title}</h4>
        <div className="flex gap-2">
          {subject && (
            <span className="text-[10px] uppercase font-bold text-gray-500 bg-white px-2 py-1 rounded-full border border-gray-100">
              {subject.name}
            </span>
          )}
          <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${isRevision ? 'text-yellow-700 bg-softYellow/40' : 'text-gray-500 bg-gray-100'}`}>
            {isRevision ? 'Revision' : `${task.priority} Priority`}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RevisionCard;
