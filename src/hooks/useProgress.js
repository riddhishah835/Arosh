import { useMemo } from 'react';
import { useTasks } from './useTasks';
import { useSubjects } from './useSubjects';

export const useProgress = () => {
  const { tasks, completedTasks } = useTasks();
  const { subjects, topics } = useSubjects();

  const completionPercentage = useMemo(() => {
    if (tasks.length === 0) return 0;
    return Math.round((completedTasks.length / tasks.length) * 100);
  }, [tasks, completedTasks]);

  const subjectProgress = useMemo(() => {
    return subjects.map(subject => {
      const subjectTasks = tasks.filter(t => t.subject === subject.id);
      const subjectCompleted = subjectTasks.filter(t => t.status === 'Completed');
      const percentage = subjectTasks.length === 0 ? 0 : Math.round((subjectCompleted.length / subjectTasks.length) * 100);
      
      return {
        name: subject.name,
        percentage,
        total: subjectTasks.length,
        completed: subjectCompleted.length,
        color: subject.color || 'var(--primary)'
      };
    });
  }, [subjects, tasks]);

  const topicsProgress = useMemo(() => {
    const completedTopics = topics.filter(t => t.status === 'Completed').length;
    const totalTopics = topics.length;
    return {
      completed: completedTopics,
      total: totalTopics,
      percentage: totalTopics === 0 ? 0 : Math.round((completedTopics / totalTopics) * 100)
    };
  }, [topics]);

  return {
    completionPercentage,
    subjectProgress,
    topicsProgress,
    totalTasks: tasks.length,
    completedCount: completedTasks.length
  };
};
