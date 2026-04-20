import React from 'react';

const Filters = ({ subjects, filterSubject, setFilterSubject, priorities, filterPriority, setFilterPriority }) => {
  return (
    <>
      <select className="input-field w-auto min-w-[160px] bg-gray-50" value={filterSubject} onChange={e => setFilterSubject(e.target.value)}>
        <option value="All">All Subjects</option>
        {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>

      <select className="input-field w-auto min-w-[150px] bg-gray-50" value={filterPriority} onChange={e => setFilterPriority(e.target.value)}>
        <option value="All">All Priorities</option>
        {priorities.map(p => <option key={p} value={p}>{p}</option>)}
      </select>
    </>
  );
};

export default Filters;
