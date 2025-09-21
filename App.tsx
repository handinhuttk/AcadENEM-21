
import React, { useState } from 'react';
import LoginScreen from './screens/LoginScreen';
import TodayScreen from './screens/TodayScreen';
import PlanScreen from './screens/PlanScreen';
import SubjectsScreen from './screens/SubjectsScreen';
import ProfileScreen from './screens/ProfileScreen';
import BottomNav from './components/BottomNav';
import { Task } from './types';
import { INITIAL_TASKS } from './constants';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('hoje');
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleToggleTask = (taskId: number) => {
    const updatedTasks = tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
    
    const wasJustCompleted = updatedTasks.find(t => t.id === taskId)?.completed;
    if (wasJustCompleted) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000); // Confetti lasts for 2 seconds
    }
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'hoje':
        return <TodayScreen tasks={tasks.filter(t => t.day === 1)} onToggleTask={handleToggleTask} />;
      case 'plano':
        return <PlanScreen tasks={tasks} />;
      case 'materias':
        return <SubjectsScreen tasks={tasks} />;
      case 'perfil':
        return <ProfileScreen tasks={tasks} />;
      default:
        return <TodayScreen tasks={tasks.filter(t => t.day === 1)} onToggleTask={handleToggleTask} />;
    }
  };

  if (!isAuthenticated) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="bg-gray-800 min-h-screen flex items-center justify-center font-sans">
        <div className="relative w-full max-w-sm h-[800px] max-h-[90vh] bg-light-bg rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            <main className="flex-1 overflow-y-auto pb-20">
              {renderScreen()}
            </main>
            <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
            {showConfetti && <Confetti />}
        </div>
    </div>
  );
};

const Confetti: React.FC = () => {
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(50)].map((_, i) => {
                const style = {
                    left: `${Math.random() * 100}%`,
                    animationDuration: `${Math.random() * 2 + 3}s`,
                    animationDelay: `${Math.random() * 2}s`,
                    backgroundColor: ['#4361EE', '#06D6A0', '#FF9E64'][Math.floor(Math.random() * 3)],
                };
                return <div key={i} className="confetti" style={style}></div>
            })}
            <style>{`
                @keyframes fall {
                    0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
                    100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
                }
                .confetti {
                    position: absolute;
                    width: 8px;
                    height: 16px;
                    border-radius: 4px;
                    animation: fall linear infinite;
                }
            `}</style>
        </div>
    )
}

export default App;
