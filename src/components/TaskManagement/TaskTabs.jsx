import React from 'react';

const TaskTabs = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      {tabs.map(tab => (
        <button 
          key={tab} 
          className={`whitespace-nowrap px-5 py-2 rounded-full font-medium transition-colors ${activeTab === tab ? 'bg-lavender text-white shadow-soft' : 'text-gray-500 hover:bg-gray-50'}`}
          onClick={() => onTabChange(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default TaskTabs;
