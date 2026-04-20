import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useTasks } from '../hooks/useTasks';
import { useSubjects } from '../hooks/useSubjects';
import { format, isSameDay } from 'date-fns';
import { FiCalendar, FiAlertTriangle, FiBookOpen, FiPlus } from 'react-icons/fi';
import RevisionList from '../components/RevisionManagement/RevisionList';
import TaskForm from '../components/TaskManagement/TaskForm';
import './Revision.css'; // Only used for react-calendar third-party overrides now

const Revision = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showForm, setShowForm] = useState(false);
  
  const { tasks, addTask } = useTasks();
  const { topics, getSubjectById, subjects, getTopicsBySubject } = useSubjects();

  const revisionTopics = topics.filter(t => t.status === 'Needs Revision');

  const handleAddTask = (data) => {
    addTask(data);
    setShowForm(false);
  };

  const tasksForSelectedDate = tasks.filter(task => {
    return task.deadline && isSameDay(new Date(task.deadline), selectedDate);
  });

  const tileContent = ({ date, view }) => {
    if (view !== 'month') return null;
    
    const dayTasks = tasks.filter(task => task.deadline && isSameDay(new Date(task.deadline), date));
    const revisionCount = dayTasks.filter(t => t.status === 'Revision').length;
    const regularCount = dayTasks.length - revisionCount;
    
    if (dayTasks.length > 0) {
      return (
        <div className="absolute bottom-1 w-full flex justify-center gap-1">
          {regularCount > 0 && <div className="bg-pastelBlue w-2 h-2 rounded-full shadow-sm" title={`${regularCount} regular tasks`}></div>}
          {revisionCount > 0 && <div className="bg-softYellow w-2 h-2 rounded-full shadow-sm" title={`${revisionCount} revision tasks`}></div>}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Memory Vault</h2>
        <p className="text-gray-500">Because memory is a fleeting illusion.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="glass-card lg:col-span-7 xl:col-span-8 p-6 flex flex-col">
          <div className="tail-calendar-wrapper">
            <Calendar
              onChange={setSelectedDate}
              value={selectedDate}
              tileContent={tileContent}
              className="w-full border-none font-sans bg-transparent"
              next2Label={null}
              prev2Label={null}
            />
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5 xl:col-span-4">
          <div className="glass-card p-6 flex flex-col min-h-[300px]">
            <div className="mb-6 pb-4 border-b border-gray-100 flex justify-between items-center text-gray-800 font-semibold text-lg">
              <div className="flex items-center gap-2">
                <FiCalendar className="text-pastelBlue" /> 
                <h3>Schedule for {format(selectedDate, 'MMM dd, yyyy')}</h3>
              </div>
              <button 
                className="btn-primary text-sm py-2 px-3 flex items-center gap-1"
                onClick={() => setShowForm(!showForm)}
              >
                <FiPlus /> Add Revision
              </button>
            </div>

            {showForm && (
              <TaskForm
                subjects={subjects}
                getTopicsBySubject={getTopicsBySubject}
                onSave={handleAddTask}
                onCancel={() => setShowForm(false)}
                defaultDate={selectedDate}
                defaultStatus="Revision"
              />
            )}

              <div className="flex-1 overflow-y-auto flex flex-col gap-4">
                <RevisionList 
                  tasks={tasksForSelectedDate} 
                  getSubjectById={getSubjectById} 
                />
              </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Revision;
