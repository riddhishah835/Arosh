import React from 'react';
import { FiCheckCircle, FiTrash2, FiCalendar, FiFlag } from 'react-icons/fi';
import { format } from 'date-fns';

const TaskCard = ({ task, subject, onUpdateTask, onDelete }) => {
  const isOverdue = task.deadline && new Date(task.deadline) < new Date(new Date().setHours(0,0,0,0)) && task.status !== 'Completed';

  return (
    <div className={`bg-white rounded-2xl p-6 border transition-all duration-300 flex flex-col gap-4 shadow-sm hover:shadow-soft hover:-translate-y-1 ${
      task.status === 'Completed' ? 'opacity-60 border-gray-100 bg-gray-50/50' : 
      isOverdue ? 'border-red-200 bg-red-50/30' : 'border-gray-100'
    }`}>
      <div className="flex justify-between items-start">
        <div className="flex flex-wrap gap-2">
          {subject && (
            <span className="badge" style={{ backgroundColor: `${subject.color}20`, color: subject.color }}>
              {subject.name}
            </span>
          )}
          <select className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider outline-none cursor-pointer appearance-none ${
            task.priority === 'High' ? 'bg-red-100 text-red-500' :
            task.priority === 'Medium' ? 'bg-softYellow/60 text-yellow-700' :
            'bg-peacockGreen/20 text-peacockGreen'
          }`} value={task.priority} onChange={(e) => {
            if (onUpdateTask) onUpdateTask(task.id, { priority: e.target.value });
          }}>
            <option value="Low" className="bg-white text-peacockGreen">Low</option>
            <option value="Medium" className="bg-white text-yellow-700">Medium</option>
            <option value="High" className="bg-white text-red-500">High</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button 
            className={`text-2xl hover:scale-110 transition-transform ${task.status === 'Completed' ? 'text-peacockGreen' : 'text-gray-300 hover:text-peacockGreen'}`} 
            onClick={() => onUpdateTask(task.id, { status: task.status === 'Completed' ? 'Pending' : 'Completed' })}
          >
            <FiCheckCircle />
          </button>
          <button className="text-gray-400 hover:text-red-500 p-1 transition-colors" onClick={() => onDelete(task.id)}>
            <FiTrash2 size={18} />
          </button>
        </div>
      </div>
      
      <h3 className={`text-xl font-bold leading-snug mt-2 ${task.status === 'Completed' ? 'line-through text-gray-400' : 'text-gray-800'}`}>
        {task.title}
      </h3>
      
      <div className="flex flex-wrap gap-4 pt-4 mt-auto border-t border-gray-50 text-sm font-medium">
        <div className={`flex items-center gap-1.5 ${isOverdue ? 'text-red-500 font-bold' : 'text-gray-500'}`}>
          <FiCalendar /> 
          <input 
            type="date"
            className="bg-transparent outline-none cursor-pointer w-[120px]"
            value={task.deadline ? new Date(task.deadline).toISOString().split('T')[0] : ''}
            onChange={(e) => onUpdateTask(task.id, { deadline: e.target.value })}
          />
        </div>
        <div className="flex items-center gap-1.5 text-gray-500">
          <FiFlag /> 
          <select 
            className="bg-transparent outline-none cursor-pointer text-gray-700"
            value={task.status}
            onChange={(e) => onUpdateTask(task.id, { status: e.target.value })}
          >
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Revision">Revision</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
