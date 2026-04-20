import React from 'react';

const SortDropdown = ({ sortBy, setSortBy }) => {
  return (
    <select className="input-field w-auto min-w-[180px] bg-gray-50" value={sortBy} onChange={e => setSortBy(e.target.value)}>
      <option value="due_date">Sort: Due Date</option>
      <option value="priority">Sort: Priority</option>
      <option value="subject">Sort: Subject Name</option>
    </select>
  );
};

export default SortDropdown;
