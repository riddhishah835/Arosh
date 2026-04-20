import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { FiPlus, FiFolder } from 'react-icons/fi';
import { useSubjects } from '../hooks/useSubjects';
import { toast } from 'react-toastify';
import { AnimatePresence } from 'framer-motion';

// Components
import SubjectCard from '../components/SubjectManagement/SubjectCard';
import TopicCard from '../components/SubjectManagement/TopicCard';
import TopicForm from '../components/SubjectManagement/TopicForm';

const subjectSchema = yup.object().shape({
  name: yup.string().required('Subject name is required').max(30),
  description: yup.string().max(100),
  color: yup.string().required('Color is required')
});

const SUBJECT_COLORS = ['#A7C7E7', '#6EC1B6', '#FDE68A', '#C4B5FD', '#ef4444', '#f59e0b', '#ec4899'];

const Subjects = () => {
  const { subjects, addSubject, deleteSubject, topics, addTopic, deleteTopic, getTopicsBySubject, updateTopic } = useSubjects();
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [showSubjectForm, setShowSubjectForm] = useState(false);
  const [showTopicForm, setShowTopicForm] = useState(false);

  const { register: registerSubject, handleSubmit: handleSubjectSubmit, reset: resetSubject, formState: { errors: subjectErrors } } = useForm({
    resolver: yupResolver(subjectSchema),
    defaultValues: { color: SUBJECT_COLORS[0] }
  });

  const onAddSubject = (data) => {
    addSubject(data);
    resetSubject();
    setShowSubjectForm(false);
    toast.success('Subject added successfully!');
  };

  const onAddTopic = (data) => {
    if (!selectedSubject) return;
    addTopic({ ...data, subjectId: selectedSubject.id });
    setShowTopicForm(false);
    toast.success('Topic added successfully!');
  };

  const handleSubjectClick = (subject) => {
    setSelectedSubject(subject);
    setShowTopicForm(false);
  };

  const handleDeleteSubject = (id) => {
    deleteSubject(id);
    if (selectedSubject?.id === id) setSelectedSubject(null);
  };

  const selectedTopics = selectedSubject ? getTopicsBySubject(selectedSubject.id) : [];

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-120px)] animate-fade-in">
        
      {/* Left Panel: Subjects List */}
      <div className="glass-card flex flex-col lg:w-96 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">Grimoires</h2>
          <button 
            className="w-10 h-10 rounded-full bg-lavender/20 text-lavender hover:bg-lavender hover:text-white flex items-center justify-center transition-all shadow-sm" 
            onClick={() => setShowSubjectForm(!showSubjectForm)}
          >
            <FiPlus size={20} />
          </button>
        </div>

        {showSubjectForm && (
          <form onSubmit={handleSubjectSubmit(onAddSubject)} className="p-6 bg-gray-50/50 border-b border-gray-100 flex flex-col gap-4 animate-fade-in">
            <div>
              <input className="input-field shadow-sm" placeholder="Subject Name" {...registerSubject('name')} />
              <p className="text-red-400 text-xs mt-1 px-1">{subjectErrors.name?.message}</p>
            </div>
            
            <input className="input-field shadow-sm" placeholder="Short Description" {...registerSubject('description')} />
            
            <div className="flex gap-3 mt-2">
              {SUBJECT_COLORS.map(color => (
                <label key={color} className="cursor-pointer relative flex items-center justify-center">
                  <input type="radio" value={color} className="peer sr-only" {...registerSubject('color')} />
                  <span className="w-6 h-6 rounded-full border-2 border-transparent peer-checked:scale-125 peer-checked:ring-2 peer-checked:ring-offset-2 transition-all" style={{ backgroundColor: color }}></span>
                </label>
              ))}
            </div>
            
            <div className="flex justify-end gap-2 mt-2">
              <button type="button" className="btn-secondary" onClick={() => setShowSubjectForm(false)}>Cancel</button>
              <button type="submit" className="btn-primary">Save Subject</button>
            </div>
          </form>
        )}

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {subjects.length === 0 && !showSubjectForm && (
            <p className="text-center text-gray-400 italic p-8">No subjects yet. Create one to get started!</p>
          )}
          {subjects.map(subject => (
            <SubjectCard 
              key={subject.id}
              subject={subject}
              topicsCount={getTopicsBySubject(subject.id).length}
              isSelected={selectedSubject?.id === subject.id}
              onClick={() => handleSubjectClick(subject)}
              onDelete={handleDeleteSubject}
            />
          ))}
        </div>
      </div>


      <div className="glass-card flex-1 flex flex-col overflow-hidden">
        {selectedSubject ? (
          <>
            <div className="p-6 border-b border-gray-100 flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold" style={{ color: selectedSubject.color }}>{selectedSubject.name}</h2>
                <p className="text-gray-500 mt-1">{selectedSubject.description || 'Manage topics for this subject'}</p>
              </div>
              <button className="btn-primary" onClick={() => setShowTopicForm(!showTopicForm)}>
                <FiPlus className="shrink-0" /> <span className="hidden sm:inline">Add Topic</span>
              </button>
            </div>

            <AnimatePresence>
              {showTopicForm && (
                <TopicForm 
                  onSave={onAddTopic} 
                  onCancel={() => setShowTopicForm(false)} 
                />
              )}
            </AnimatePresence>

            <div className="flex-1 overflow-y-auto p-6 bg-gray-50/30">
              {selectedTopics.length === 0 && !showTopicForm && (
                <div className="h-full flex flex-col items-center justify-center gap-4 text-gray-400">
                  <FiFolder size={64} className="text-gray-200" />
                  <p className="text-lg">No topics added yet.</p>
                </div>
              )}
              
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                {selectedTopics.map(topic => (
                    <TopicCard 
                      key={topic.id} 
                      topic={topic} 
                      onDelete={deleteTopic} 
                      onUpdateStatus={(id, status) => updateTopic(id, { status })}
                      onUpdateDifficulty={(id, difficulty) => updateTopic(id, { difficulty })}
                    />
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center gap-4 text-gray-400 bg-gray-50/20">
            <FiFolder size={72} className="text-gray-200" />
            <h3 className="text-xl font-medium text-gray-500">Select a Subject</h3>
            <p>Choose a subject from the sidebar to view its topics.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Subjects;
