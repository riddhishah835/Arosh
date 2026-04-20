import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiGrid, FiBook, FiCheckSquare, FiCalendar, FiMessageSquare } from 'react-icons/fi';

const navItems = [
  { path: '/dashboard', label: 'The Observatory', icon: <FiGrid /> },
  { path: '/subjects', label: 'Grimoires', icon: <FiBook /> },
  { path: '/tasks', label: 'Side Quests', icon: <FiCheckSquare /> },
  { path: '/revision', label: 'Memory Vault', icon: <FiCalendar /> },
  { path: '/ai-tools', label: 'The Oracle', icon: <FiMessageSquare /> },
];

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white border-r border-peacockGreen/10 flex flex-col h-screen sticky top-0 py-6 px-4 shadow-soft z-20">
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="bg-peacockGreen/10 p-2 rounded-2xl flex items-center justify-center">
          <FiBook size={24} className="text-peacockGreen" />
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-peacockGreen to-pastelBlue bg-clip-text text-transparent">
          Arosh
        </h1>
      </div>

      <nav className="flex flex-col gap-2 flex-1">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3 px-4 py-3 rounded-2xl font-medium transition-all duration-300 ${
                isActive 
                  ? 'bg-peacockGreen/10 text-peacockGreen shadow-sm relative after:absolute after:left-0 after:top-1/2 after:-translate-y-1/2 after:h-8 after:w-1 after:bg-peacockGreen after:rounded-r-full' 
                  : 'text-gray-500 hover:bg-pastelBlue/5 hover:text-peacockGreen'
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

    </aside>
  );
};

export default Sidebar;
