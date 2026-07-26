import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const TodaysTasksOS = ({ onOpenCreateTask }) => {
  const [tasks, setTasks] = useState([
    {
      id: '1',
      title: 'Design system components',
      workspace: 'Workspace: Design System',
      priority: 'High',
      priorityColor: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
      done: false,
    },
    {
      id: '2',
      title: 'Fix authentication flow',
      workspace: 'Workspace: ConnectMavai Dev',
      priority: 'Medium',
      priorityColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      done: false,
    },
    {
      id: '3',
      title: 'Review pull request #245',
      workspace: 'Workspace: Mavai Core Team',
      priority: 'High',
      priorityColor: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
      done: false,
    },
    {
      id: '4',
      title: 'Update documentation',
      workspace: 'Workspace: AI Research Lab',
      priority: 'Low',
      priorityColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      done: false,
    },
  ]);

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <div className="p-5 rounded-2xl bg-[#0F1524] border border-[#1E283D] space-y-4 text-left">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-sm text-white">Today's Tasks</h3>
        <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300">
          View all
        </button>
      </div>

      {/* Checklist */}
      <div className="space-y-2.5">
        {tasks.map((task) => (
          <div
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className="flex items-center justify-between p-3 rounded-xl bg-[#141A29] border border-[#1E283D] hover:border-purple-500/40 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => {}}
                className="w-4 h-4 rounded border-slate-700 text-purple-600 focus:ring-purple-500 bg-slate-900"
              />
              <div>
                <p className={`text-xs font-bold ${task.done ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                  {task.title}
                </p>
                <span className="text-[10px] text-slate-400 block font-mono">{task.workspace}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${task.priorityColor}`}>
                {task.priority}
              </span>
              <div className="w-5 h-5 rounded-full bg-purple-600 text-white font-bold text-[9px] flex items-center justify-center">
                M
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add New Task Button */}
      <button
        onClick={onOpenCreateTask}
        className="w-full py-2.5 rounded-xl border border-dashed border-[#1E283D] hover:border-purple-500/50 text-indigo-400 hover:text-indigo-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
      >
        <Plus className="w-4 h-4" /> Add new task
      </button>
    </div>
  );
};

export default TodaysTasksOS;
