import React from 'react';
import RevisionCard from './RevisionCard';

const RevisionList = ({ tasks, getSubjectById }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-gray-400 italic text-center p-4">
        No revision tasks scheduled for this date.
      </div>
    );
  }

  return (
    <>
      {tasks.map(task => (
        <RevisionCard 
          key={task.id} 
          task={task} 
          subject={getSubjectById(task.subject)} 
        />
      ))}
    </>
  );
};

export default RevisionList;
