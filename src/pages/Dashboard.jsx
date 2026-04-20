import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend
} from 'recharts';
import { FiCheckCircle, FiClock, FiAlertCircle, FiClipboard } from 'react-icons/fi';
import { useProgress } from '../hooks/useProgress';
import { useTasks } from '../hooks/useTasks';

const Dashboard = () => {
  const { completionPercentage, subjectProgress, totalTasks, completedCount } = useProgress();
  const { tasks, pendingTasks, revisionTasks } = useTasks();

  const metrics = [
    { label: 'Total Tasks', value: totalTasks, icon: <FiClipboard />, color: 'text-pastelBlue', bg: 'bg-pastelBlue/20' },
    { label: 'Completed', value: completedCount, icon: <FiCheckCircle />, color: 'text-peacockGreen', bg: 'bg-peacockGreen/20' },
    { label: 'Pending', value: pendingTasks.length, icon: <FiClock />, color: 'text-softYellow', bg: 'bg-softYellow/30' },
    { label: 'For Revision', value: revisionTasks.length, icon: <FiAlertCircle />, color: 'text-lavender', bg: 'bg-lavender/30' }
  ];

  const pieData = [
    { name: 'Completed', value: completedCount, color: '#6EC1B6' },
    { name: 'Pending', value: pendingTasks.length, color: '#FDE68A' },
    { name: 'Revision', value: revisionTasks.length, color: '#C4B5FD' }
  ].filter(d => d.value > 0);

  // Dynamic weekly productivity data based on task deadlines for the past 7 days
  const weeklyData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const data = [];
    const today = new Date();
    
    // Create an array for the last 7 days ending today
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      data.push({
        name: days[d.getDay()],
        dateStr: d.toDateString(),
        tasks: 0
      });
    }

    // Count tasks with deadlines falling on those days
    tasks.forEach(task => {
      if (!task.deadline) return;
      
      const taskDate = new Date(task.deadline).toDateString();
      const dayData = data.find(d => d.dateStr === taskDate);
      if (dayData) {
        dayData.tasks += 1;
      }
    });

    return data.map(({ name, tasks }) => ({ name, tasks }));
  }, [tasks]);

  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">The Observatory</h2>
        <p className="text-gray-500">Gaze into the abyss of your productivity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, idx) => (
          <div key={idx} className="glass-card p-6 flex items-center gap-5 hover:-translate-y-1">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${metric.bg} ${metric.color}`}>
              {metric.icon}
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-800">{metric.value}</h3>
              <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">{metric.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 min-h-[350px] flex flex-col">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">Subject Progress</h3>
          {subjectProgress.length > 0 ? (
            <div className="flex-1 w-full h-full min-h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectProgress} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <XAxis type="number" domain={[0, 100]} stroke="#cbd5e1" />
                  <YAxis dataKey="name" type="category" width={100} stroke="#64748b" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderColor: '#f1f5f9', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}
                  />
                  <Bar dataKey="percentage" fill="#A7C7E7" radius={[0, 8, 8, 0]}>
                    {subjectProgress.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color !== 'var(--primary)' ? entry.color : '#A7C7E7'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-gray-400 italic">
              Add subjects to see progress
            </div>
          )}
        </div>

        <div className="glass-card p-6 min-h-[350px] flex flex-col">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">Task Distribution</h3>
          {pieData.length > 0 ? (
            <div className="flex-1 relative min-h-[250px]">
              <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
                <span className="text-3xl font-bold text-gray-800">{completionPercentage}%</span>
                <span className="text-xs text-gray-400 uppercase font-semibold mt-1">Done</span>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderColor: '#f1f5f9', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}
                  />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-gray-400 italic">
              No tasks available
            </div>
          )}
        </div>

        <div className="glass-card p-6 lg:col-span-2 min-h-[320px] flex flex-col">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">Weekly Productivity</h3>
          <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderColor: '#f1f5f9', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}
                />
                <Line type="monotone" dataKey="tasks" stroke="#C4B5FD" strokeWidth={4} dot={{ r: 5, fill: '#C4B5FD' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
