import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { format } from 'date-fns';

const taskSchema = yup.object().shape({
  title: yup.string().required('Title is required'),
  subject: yup.string().required('Subject is required'),
  topic: yup.string().required('Topic is required'),
  deadline: yup.date().required('Deadline is required'),
  priority: yup.string().required('Priority is required'),
  status: yup.string().required('Status is required')
});

const PRIORITIES = ['Low', 'Medium', 'High'];

const TaskForm = ({ subjects, getTopicsBySubject, onSave, onCancel, defaultDate, defaultStatus }) => {
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
    resolver: yupResolver(taskSchema),
    defaultValues: { 
      priority: 'Medium', 
      status: defaultStatus || 'Pending',
      deadline: defaultDate ? format(defaultDate, 'yyyy-MM-dd') : ''
    }
  });

  const selectedFormSubject = watch('subject');
  const availableTopics = selectedFormSubject ? getTopicsBySubject(selectedFormSubject) : [];

  const handleSave = (data) => {
    onSave({ ...data, deadline: new Date(data.deadline).toISOString() });
    reset();
  };

  return (
    <div className="glass-card p-6 mb-2 shrink-0 animate-fade-in shadow-soft-lg border-2 border-lavender/30">
      <h3 className="text-lg font-bold text-gray-800 mb-6 pb-2 border-b border-gray-100">Create New Task</h3>
      <form onSubmit={handleSubmit(handleSave)} className="flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">Task Title</label>
            <input className="input-field" placeholder="E.g. Solve 10 Binary Tree problems" {...register('title')} />
            <p className="text-red-400 text-xs mt-1">{errors.title?.message}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">Subject</label>
            <select className="input-field" {...register('subject')}>
              <option value="">Select Subject</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <p className="text-red-400 text-xs mt-1">{errors.subject?.message}</p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">Topic</label>
            <select className="input-field disabled:opacity-50" {...register('topic')} disabled={!selectedFormSubject}>
              <option value="">Select Topic</option>
              {availableTopics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
            <p className="text-red-400 text-xs mt-1">{errors.topic?.message}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">Deadline</label>
            <input type="date" className="input-field" {...register('deadline')} />
            <p className="text-red-400 text-xs mt-1">{errors.deadline?.message}</p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">Priority</label>
            <select className="input-field" {...register('priority')}>
              {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">Status</label>
            <select className="input-field" {...register('status')}>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Revision">For Revision</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
          <button type="submit" className="btn-primary">Save Task</button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
