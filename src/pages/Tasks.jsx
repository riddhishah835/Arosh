import React, { useState, useMemo } from 'react';
import { FiPlus, FiCheckSquare } from 'react-icons/fi';
import { useTasks } from '../hooks/useTasks';
import { useSubjects } from '../hooks/useSubjects';
import { useDebounce } from '../hooks/useDebounce';
import { toast } from 'react-toastify';


import TaskForm from '../components/TaskManagement/TaskForm';
import TaskTabs from '../components/TaskManagement/TaskTabs';
import TaskCard from '../components/TaskManagement/TaskCard';
import SearchBar from '../components/TaskManagement/SearchBar';
import Filters from '../components/TaskManagement/Filters';
import SortDropdown from '../components/TaskManagement/SortDropdown';

const TABS = ['All Tasks', 'Pending', 'Completed', 'Overdue', 'Revision'];
const PRIORITIES = ['Low', 'Medium', 'High'];

const Tasks = () => {
  const { tasks, addTask, updateTask, deleteTask, pendingTasks, completedTasks, overdueTasks, revisionTasks } = useTasks();
  const { subjects, getTopicsBySubject, getSubjectById, topics } = useSubjects();
  
  const [activeTab, setActiveTab] = useState('All Tasks');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);
  
  const [filterSubject, setFilterSubject] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [sortBy, setSortBy] = useState('due_date');
  const [showForm, setShowForm] = useState(false);

  const onAddTask = (data) => {
    addTask(data);
    setShowForm(false);
    toast.success('Task created successfully!');
  };

  const getFilteredTasks = () => {
    let filtered = [...tasks];
    if (activeTab === 'Pending') filtered = pendingTasks;
    else if (activeTab === 'Completed') filtered = completedTasks;
    else if (activeTab === 'Overdue') filtered = overdueTasks;
    else if (activeTab === 'Revision') filtered = revisionTasks;

    if (debouncedSearch) {
      const query = debouncedSearch.toLowerCase();
      filtered = filtered.filter(t => {
        // Match against Task Title
        if (t.title && t.title.toLowerCase().includes(query)) return true;
        
        // Match against Topic Name and Notes
        if (t.topic) {
          const matchedTopic = topics.find(tp => tp.id === t.topic);
          if (matchedTopic) {
            if (matchedTopic.name && matchedTopic.name.toLowerCase().includes(query)) return true;
            if (matchedTopic.notes && matchedTopic.notes.toLowerCase().includes(query)) return true;
          }
        }
        return false;
      });
    }

    if (filterSubject !== 'All') {
      filtered = filtered.filter(t => t.subject === filterSubject);
    }
    if (filterPriority !== 'All') {
      filtered = filtered.filter(t => t.priority === filterPriority);
    }

    filtered.sort((a, b) => {
      if (sortBy === 'due_date') {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline) - new Date(b.deadline);
      }
      if (sortBy === 'priority') {
        const pValues = { High: 3, Medium: 2, Low: 1 };
        return pValues[b.priority] - pValues[a.priority];
      }
      if (sortBy === 'subject') {
        const subA = getSubjectById(a.subject)?.name || '';
        const subB = getSubjectById(b.subject)?.name || '';
        return subA.localeCompare(subB);
      }
      return 0;
    });

    return filtered;
  };

  const currentTasks = useMemo(() => getFilteredTasks(), [
    tasks, activeTab, debouncedSearch, filterSubject, filterPriority, sortBy, topics, getSubjectById
  ]);

  const toggleTaskStatus = (task) => {
    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    updateTask(task.id, { status: newStatus });
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in md:h-[calc(100vh-120px)] h-auto overflow-y-auto pb-8">
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Side Quests</h2>
          <p className="text-gray-500 mt-1">Dragons awaiting to be slain.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          <FiPlus /> New Task
        </button>
      </div>

      {showForm && (
        <TaskForm 
          subjects={subjects}
          getTopicsBySubject={getTopicsBySubject}
          onSave={onAddTask}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="glass-card flex-1 flex flex-col md:overflow-hidden overflow-visible h-auto min-h-[500px]">
        {/* Toolbar: Tabs, Search, Filters */}
        <div className="p-6 border-b border-gray-100 flex flex-col gap-6 shrink-0">
          <TaskTabs 
            tabs={TABS} 
            activeTab={activeTab} 
            onTabChange={setActiveTab} 
          />

          <div className="flex flex-col md:flex-row gap-4">
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <Filters 
              subjects={subjects} 
              filterSubject={filterSubject} 
              setFilterSubject={setFilterSubject}
              priorities={PRIORITIES}
              filterPriority={filterPriority}
              setFilterPriority={setFilterPriority}
            />
            <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
          </div>
        </div>

        {/* Tasks List */}
        <div className="flex-1 p-6 bg-gray-50/30 overflow-y-auto">
          {currentTasks.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center gap-4 text-gray-400">
              <FiCheckSquare size={56} className="text-gray-200" />
              <h3 className="text-xl font-medium text-gray-600">No tasks found</h3>
              <p>Try adjusting your search or filters, or create a new task.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {currentTasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  subject={getSubjectById(task.subject)}
                  onUpdateTask={updateTask}
                  onDelete={deleteTask}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tasks;
