import React from 'react';
import { FiTrash2 } from 'react-icons/fi';

const TopicCard = ({ topic, onDelete, onUpdateStatus, onUpdateDifficulty }) => {
  
  const getDifficultyStyles = (diff) => {
    switch (diff) {
      case 'Easy': return 'bg-peacockGreen/20 text-peacockGreen ring-1 ring-peacockGreen/30';
      case 'Medium': return 'bg-softYellow/40 text-yellow-700 ring-1 ring-softYellow/50';
      case 'Hard': return 'bg-red-100 text-red-500 ring-1 ring-red-200';
      default: return 'bg-gray-100 text-gray-500';
    }
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case 'Completed': return 'bg-peacockGreen/20 text-peacockGreen ring-1 ring-peacockGreen/30';
      case 'In Progress': return 'bg-pastelBlue/30 text-blue-700 ring-1 ring-pastelBlue/50';
      case 'Needs Revision': return 'bg-lavender/40 text-purple-700 ring-1 ring-lavender/50';
      default: return 'bg-gray-50 text-gray-500 ring-1 ring-gray-200';
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-4 shadow-sm hover:shadow-soft hover:-translate-y-1 transition-all group">
      <div className="flex justify-between items-start">
        <h4 className="text-lg font-semibold text-gray-800 leading-tight pr-4">{topic.name}</h4>
        <button 
          className="text-gray-300 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all" 
          onClick={() => onDelete(topic.id)}
          title="Delete Topic"
        >
          <FiTrash2 />
        </button>
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        <select 
          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider outline-none cursor-pointer appearance-none ${getDifficultyStyles(topic.difficulty)}`}
          value={topic.difficulty}
          onChange={(e) => {
            if (onUpdateDifficulty) onUpdateDifficulty(topic.id, e.target.value);
          }}
        >
          <option value="Easy" className="bg-white text-peacockGreen">Easy</option>
          <option value="Medium" className="bg-white text-yellow-700">Medium</option>
          <option value="Hard" className="bg-white text-red-500">Hard</option>
        </select>
        <select 
          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider outline-none cursor-pointer appearance-none ${getStatusStyles(topic.status)}`}
          value={topic.status}
          onChange={(e) => onUpdateStatus(topic.id, e.target.value)}
        >
          <option value="Not Started" className="bg-white text-gray-500">Not Started</option>
          <option value="In Progress" className="bg-white text-blue-700">In Progress</option>
          <option value="Needs Revision" className="bg-white text-purple-700">Needs Revision</option>
          <option value="Completed" className="bg-white text-peacockGreen">Completed</option>
        </select>
      </div>
      {topic.notes && (
        <div className="bg-gray-50 rounded-xl p-3 border-l-[3px] border-lavender/60 text-sm text-gray-600 italic">
          {topic.notes}
        </div>
      )}
    </div>
  );
};

export default TopicCard;
