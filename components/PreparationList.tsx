
import React from 'react';
import { Task } from '../types';

interface PreparationListProps {
  tasks: Task[];
  toggleTask: (id: string) => void;
  tasksLeft: number;
}

const PreparationList: React.FC<PreparationListProps> = ({ tasks, toggleTask, tasksLeft }) => {
  return (
    <section>
      <div className="flex justify-between items-end mb-4 px-2">
        <h2 className="text-2xl font-bold text-[#1b140e]">Daily Routine</h2>
        <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
          {tasksLeft} Remaining
        </span>
      </div>
      <div className="grid gap-3">
        {tasks.map(task => (
          <div 
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={`flex items-center p-4 bg-white border-2 rounded-xl cursor-pointer hover:border-primary transition-all shadow-sm ${task.completed ? 'opacity-60 grayscale-[0.3]' : ''}`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 transition-colors ${task.completed ? 'bg-primary text-white' : 'bg-bakelite-cream text-primary'}`}>
              <span className="material-symbols-outlined text-2xl">{task.icon}</span>
            </div>
            <div className="flex flex-col flex-1">
              <span className={`text-lg font-black text-[#1b140e] leading-tight ${task.completed ? 'line-through' : ''}`}>
                {task.title}
              </span>
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                {task.description}
              </span>
            </div>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${task.completed ? 'bg-primary border-primary' : 'border-gray-200'}`}>
              {task.completed && <span className="material-symbols-outlined text-white text-lg">check</span>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PreparationList;
