import { useContext, useMemo } from 'react';
import { StudyContext } from '../context/StudyContext';

export const useSubjects = () => {
  const context = useContext(StudyContext);
  if (!context) {
    throw new Error('useSubjects must be used within a StudyProvider');
  }

  const { subjects, addSubject, updateSubject, deleteSubject, topics, addTopic, updateTopic, deleteTopic } = context;

  const getTopicsBySubject = (subjectId) => {
    return topics.filter(t => t.subjectId === subjectId);
  };

  const getSubjectById = (subjectId) => {
    return subjects.find(s => s.id === subjectId);
  };

  return {
    subjects,
    addSubject,
    updateSubject,
    deleteSubject,
    topics,
    addTopic,
    updateTopic,
    deleteTopic,
    getTopicsBySubject,
    getSubjectById
  };
};
