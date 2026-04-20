import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';

const topicSchema = yup.object().shape({
  name: yup.string().required('Topic name is required'),
  difficulty: yup.string().required('Difficulty is required'),
  status: yup.string().required('Status is required'),
  notes: yup.string()
});

const TopicForm = ({ onSave, onCancel }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(topicSchema),
    defaultValues: { difficulty: 'Medium', status: 'Not Started' }
  });

  const onSubmit = (data) => {
    onSave(data);
    reset();
  };

  return (
    <motion.form 
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      onSubmit={handleSubmit(onSubmit)} 
      className="p-6 bg-lavender/5 border-b border-lavender/20 flex flex-col gap-4 overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <input className="input-field shadow-sm" placeholder="Topic Name" {...register('name')} />
          <p className="text-red-400 text-xs mt-1 px-1">{errors.name?.message}</p>
        </div>
        <select className="input-field shadow-sm text-gray-700" {...register('difficulty')}>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <select className="input-field shadow-sm text-gray-700" {...register('status')}>
          <option value="Not Started">Not Started</option>
          <option value="In Progress">In Progress</option>
          <option value="Needs Revision">Needs Revision</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
      <textarea 
        className="input-field resize-none rounded-2xl shadow-sm" 
        placeholder="Quick notes (optional)..." 
        rows="2" 
        {...register('notes')}
      ></textarea>
      
      <div className="flex justify-end gap-3 mt-2">
        <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn-primary">Save Topic</button>
      </div>
    </motion.form>
  );
};

export default TopicForm;
