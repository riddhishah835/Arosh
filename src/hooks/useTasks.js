import { useContext, useMemo } from 'react';
import { StudyContext } from '../context/StudyContext';

export const useTasks = () => {
  const context = useContext(StudyContext);
  if (!context) {
    throw new Error('useTasks must be used within a StudyProvider');
  }

  const { tasks, addTask, updateTask, deleteTask } = context;

  const pendingTasks = useMemo(() => tasks.filter(t => t.status !== 'Completed'), [tasks]);
  const completedTasks = useMemo(() => tasks.filter(t => t.status === 'Completed'), [tasks]);
  
  const overdueTasks = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return tasks.filter(t => {
      if (t.status === 'Completed' || !t.deadline) return false;
      return new Date(t.deadline) < today;
    });
  }, [tasks]);

  const revisionTasks = useMemo(() => tasks.filter(t => t.status === 'Revision'), [tasks]);

  const getTasksBySubject = (subjectId) => {
    return tasks.filter(t => t.subject === subjectId);
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    pendingTasks,
    completedTasks,
    overdueTasks,
    revisionTasks,
    getTasksBySubject
  };
};
