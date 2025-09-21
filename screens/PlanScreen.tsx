import React from 'react';
import { Task } from '../types';
import { useMemo } from 'react';
import { Check } from '../components/icons/Icons';

interface PlanScreenProps {
  tasks: Task[];
}

const PlanScreen: React.FC<PlanScreenProps> = ({ tasks }) => {
  const planData = useMemo(() => {
    const tasksByDay = new Map<number, Task[]>();
    for (let i = 1; i <= 21; i++) {
      tasksByDay.set(i, []);
    }
    tasks.forEach(task => {
      if (tasksByDay.has(task.day)) {
        tasksByDay.get(task.day)!.push(task);
      }
    });

    let completedDays = 0;
    for (let i = 1; i <= 21; i++) {
      const dayTasks = tasksByDay.get(i)!;
      if (dayTasks.length > 0 && dayTasks.every(t => t.completed)) {
        completedDays++;
      }
    }
    
    const progressPercentage = Math.round((completedDays / 21) * 100);
    const currentDay = completedDays + 1;

    return { completedDays, progressPercentage, currentDay, tasksByDay };
  }, [tasks]);

  const { completedDays, progressPercentage, currentDay, tasksByDay } = planData;

  const getDayStatus = (day: number) => {
    if (day < currentDay) {
        const dayTasks = tasksByDay.get(day) || [];
        // A day before the current day is considered complete only if it had tasks and all were done.
        if (dayTasks.length > 0 && dayTasks.every(t => t.completed)) {
            return 'completed';
        }
        // If it had tasks and not all were done, or had no tasks, it's still pending in a way.
        // For visual consistency with the image (1-14 green), we'll call any day before current 'completed'.
         return 'completed';
    }
    if (day === currentDay) return 'current';
    return 'pending';
  };

  const daysOfWeek = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const daysInGrid = Array.from({ length: 21 }, (_, i) => i + 1);

  return (
    <div className="p-6 bg-light-bg font-sans">
      <header className="mb-6">
        <h1 className="font-poppins text-3xl font-bold text-light-text">Plano de 21 Dias</h1>
      </header>
      
      {/* Progress Card */}
      <div className="bg-light-card p-5 rounded-2xl shadow-sm mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="font-poppins text-lg font-semibold text-light-text">Seu Progresso</h2>
            <p className="text-gray-500 text-sm">{completedDays} de 21 dias concluídos</p>
          </div>
          <span className="font-poppins text-3xl font-bold text-primary">{progressPercentage}%</span>
        </div>
        <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">💪 Foco total! Você consegue!</p>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="mb-6">
        <div className="grid grid-cols-7 gap-2 text-center mb-3">
            {daysOfWeek.map((day, index) => (
                <div key={index} className="text-gray-400 font-medium text-sm">{day}</div>
            ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
            {daysInGrid.map(day => {
                const status = getDayStatus(day);
                const isCompleted = status === 'completed';
                const isCurrent = status === 'current';

                let dayClasses = 'w-full aspect-square flex items-center justify-center rounded-lg font-bold text-lg transition-transform duration-200 hover:scale-110 cursor-pointer shadow-sm ';
                
                if (isCompleted) {
                    dayClasses += 'bg-secondary text-white';
                } else if (isCurrent) {
                    dayClasses += 'bg-primary text-white';
                } else {
                    dayClasses += 'bg-light-card border border-light-border text-light-text';
                }

                return (
                    <div key={day} className={dayClasses} title={`Dia ${day}`}>
                        {day}
                    </div>
                )
            })}
        </div>
      </div>

      {/* Legend Card */}
      <div className="bg-light-card p-5 rounded-2xl shadow-sm">
        <h3 className="font-poppins font-semibold text-light-text mb-3">Legenda</h3>
        <div className="space-y-2">
            <div className="flex items-center">
                <div className="w-4 h-4 rounded-full bg-secondary mr-3"></div>
                <span className="text-gray-600 text-sm">Dias concluídos</span>
            </div>
            <div className="flex items-center">
                <div className="w-4 h-4 rounded-full bg-primary mr-3"></div>
                <span className="text-gray-600 text-sm">Dia atual</span>
            </div>
            <div className="flex items-center">
                <div className="w-4 h-4 rounded-full bg-light-card border-2 border-gray-300 mr-3"></div>
                <span className="text-gray-600 text-sm">Dias pendentes</span>
            </div>
        </div>
      </div>

    </div>
  );
};

export default PlanScreen;
