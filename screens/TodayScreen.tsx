
import React from 'react';
import { Task } from '../types';
import { SUBJECTS } from '../constants';
import { Check, Plus } from '../components/icons/Icons';
import CircularProgress from '../components/CircularProgress';

interface TodayScreenProps {
  tasks: Task[];
  onToggleTask: (taskId: number) => void;
}

const TodayScreen: React.FC<TodayScreenProps> = ({ tasks, onToggleTask }) => {
  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const getSubjectInfo = (subjectName: string) => {
    return SUBJECTS.find(s => s.name === subjectName) || { color: 'text-gray-500', bgColor: 'bg-gray-100' };
  };

  const currentDate = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="p-6">
      <header className="mb-6">
        <h1 className="font-poppins text-3xl font-bold text-light-text">Dia 1/21</h1>
        <p className="text-gray-500">{currentDate}</p>
      </header>

      <div className="bg-light-card p-5 rounded-2xl shadow-sm mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-poppins text-lg font-semibold text-light-text">Tarefas de Hoje</h2>
            <p className="text-gray-400 text-sm">{completedTasks} de {totalTasks} concluídas</p>
          </div>
          <div className="relative">
            <CircularProgress progress={progress} size={50} strokeWidth={5} />
            <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-primary">{Math.round(progress)}%</span>
          </div>
        </div>
      </div>
      
      <div>
        {tasks.map((task) => {
            const subjectInfo = getSubjectInfo(task.subject);
            return (
              <div
                key={task.id}
                onClick={() => onToggleTask(task.id)}
                className="flex items-center bg-light-card p-4 rounded-xl mb-3 shadow-sm cursor-pointer"
              >
                <div className={`w-7 h-7 flex-shrink-0 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${task.completed ? 'bg-secondary border-secondary' : 'border-gray-300'}`}>
                  {task.completed && <Check className="w-4 h-4 text-white" />}
                </div>
                <div className="ml-4 flex-grow">
                  <p className={`text-light-text font-medium transition-colors duration-300 ${task.completed ? 'line-through text-gray-400' : ''}`}>{task.text}</p>
                  <div className="flex items-center text-xs text-gray-400 mt-1">
                      <span>{task.time} min</span>
                      <span className="mx-2">·</span>
                      <span className={`px-2 py-0.5 rounded-full font-semibold ${subjectInfo.bgColor} ${subjectInfo.color}`}>{task.subject}</span>
                  </div>
                </div>
              </div>
            );
        })}
      </div>
      
      <button className="fixed bottom-24 right-1/2 translate-x-1/2 sm:right-8 sm:translate-x-0 bg-primary text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform">
        <Plus className="w-7 h-7" />
      </button>
    </div>
  );
};

export default TodayScreen;
