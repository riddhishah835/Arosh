import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const StudyContext = createContext();

export const StudyProvider = ({ children }) => {
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('study_subjects');
    return saved ? JSON.parse(saved) : [];
  });

  const [topics, setTopics] = useState(() => {
    const saved = localStorage.getItem('study_topics');
    return saved ? JSON.parse(saved) : [];
  });

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('study_tasks');
    return saved ? JSON.parse(saved) : [];
  });


  useEffect(() => {
    localStorage.setItem('study_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('study_topics', JSON.stringify(topics));
  }, [topics]);

  useEffect(() => {
    localStorage.setItem('study_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addSubject = (subject) => {
    setSubjects([...subjects, { ...subject, id: uuidv4() }]);
  };
  const updateSubject = (id, updatedData) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, ...updatedData } : s));
  };
  const deleteSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const addTopic = (topic) => {
    setTopics([...topics, { ...topic, id: uuidv4(), status: topic.status || 'Not Started' }]);
  };
  const updateTopic = (id, updatedData) => {
    const topic = topics.find(t => t.id === id);
    if (topic && updatedData.status === 'Completed' && topic.status !== 'Completed') {
      const revisionDate = new Date();
      revisionDate.setDate(revisionDate.getDate() + 3);
      
      addTask({
        title: `Revise: ${topic.name}`,
        subject: topic.subjectId,
        topic: topic.id,
        deadline: revisionDate.toISOString(),
        priority: 'Medium',
        status: 'Revision'
      });
    }

    setTopics(topics.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };
  const deleteTopic = (id) => {
    setTopics(topics.filter(t => t.id !== id));
  };

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: uuidv4(), status: task.status || 'Pending' }]);
  };
  const updateTask = (id, updatedData) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };
  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const contextValue = {
    subjects, addSubject, updateSubject, deleteSubject,
    topics, addTopic, updateTopic, deleteTopic,
    tasks, addTask, updateTask, deleteTask
  };

  return (
    <StudyContext.Provider value={contextValue}>
      {children}
    </StudyContext.Provider>
  );
};
