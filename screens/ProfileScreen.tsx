
import React, { useMemo } from 'react';
import { Task } from '../types';
import { Settings, Users, LogOut, Target, Lightning, Trophy, CheckSquare, Share } from '../components/icons/Icons';

interface ProfileScreenProps {
  tasks: Task[];
}

// Helper component for achievements, redesigned to match the image
interface AchievementItemProps {
    isUnlocked: boolean;
    title: string;
    description: string;
}
const AchievementItem: React.FC<AchievementItemProps> = ({ isUnlocked, title, description }) => (
    <div className={`flex items-center p-4 rounded-xl shadow-sm ${isUnlocked ? 'bg-green-100' : 'bg-gray-100'}`}>
        <Trophy className={`w-6 h-6 mr-4 flex-shrink-0 ${isUnlocked ? 'text-green-500' : 'text-gray-400'}`} />
        <div className="flex-grow">
            <p className={`font-semibold ${isUnlocked ? 'text-gray-800' : 'text-gray-400'}`}>{title}</p>
            <p className={`text-sm ${isUnlocked ? 'text-gray-600' : 'text-gray-400'}`}>{description}</p>
        </div>
        {isUnlocked && <CheckSquare className="w-6 h-6 text-green-500 flex-shrink-0" />}
    </div>
);

const ProfileScreen: React.FC<ProfileScreenProps> = ({ tasks }) => {
  const stats = useMemo(() => {
    const completedTasks = tasks.filter(t => t.completed);
    const completedTasksCount = completedTasks.length;
    const totalTasksCount = 89; // Static total from image
    const progressPercentage = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;
    
    const totalMinutes = completedTasks.reduce((sum, task) => sum + task.time, 0);
    const totalStudyHours = Math.floor(totalMinutes / 60);

    const completedDaysSet = new Set(completedTasks.map(t => t.day));
    const sortedCompletedDays = Array.from(completedDaysSet).sort((a, b) => a - b);
    
    let consecutiveDays = 0;
    if (sortedCompletedDays.length > 0) {
        let currentStreak = 1;
        let maxStreak = 1;
        for (let i = 1; i < sortedCompletedDays.length; i++) {
            if (sortedCompletedDays[i] === sortedCompletedDays[i - 1] + 1) {
                currentStreak++;
            } else {
                currentStreak = 1;
            }
            if (currentStreak > maxStreak) {
                maxStreak = currentStreak;
            }
        }
        consecutiveDays = maxStreak;
    }

    const achievements = {
      firstWeek: consecutiveDays >= 7,
      marathoner: completedTasksCount >= 50,
      focused: totalStudyHours >= 10,
      dedicated: consecutiveDays >= 15,
    };

    return {
      completedTasksCount,
      totalTasksCount,
      progressPercentage,
      totalStudyHours,
      consecutiveDays,
      achievements
    };
  }, [tasks]);

  const handleLogout = () => {
    window.location.reload();
  };
  
  const username = "handinhuttk";

  return (
    <div className="p-6 bg-light-bg h-full overflow-y-auto font-sans">
      <h1 className="font-poppins text-3xl font-bold text-light-text mb-6">Perfil</h1>

      {/* Profile Header Card */}
      <div className="bg-white rounded-2xl p-5 shadow-sm mb-8">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-3xl flex-shrink-0">
            {username.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-bold text-xl text-gray-800">{username}</p>
            <p className="text-sm text-gray-500">Meta: ENEM 2025 🎯</p>
          </div>
        </div>
        <div className="flex justify-around mt-5 pt-4 border-t border-gray-100">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{stats.consecutiveDays}</p>
            <p className="text-xs text-gray-500">dias consecutivos</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-500">{stats.totalStudyHours}h</p>
            <p className="text-xs text-gray-500">horas de estudo</p>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <section className="mb-8">
        <h2 className="font-poppins text-xl font-semibold text-light-text mb-4">Estatísticas</h2>
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
          <div className="flex items-center mb-4">
            <Target className="w-6 h-6 text-blue-500 mr-3" />
            <p className="font-semibold text-gray-800">Tarefas Concluídas</p>
          </div>
          <div className="flex justify-between items-baseline mb-2">
            <p className="text-gray-600">{stats.completedTasksCount} de {stats.totalTasksCount}</p>
            <p className="font-bold text-lg text-gray-800">{stats.progressPercentage}%</p>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full transition-all duration-500" style={{ width: `${stats.progressPercentage}%` }}></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm flex items-center space-x-4">
          <Lightning className="w-6 h-6 text-orange-400" />
          <div>
            <p className="font-semibold text-gray-800">Sequência de Estudos</p>
            <p className="text-gray-500">{stats.consecutiveDays} dias consecutivos 🔥</p>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="mb-8">
        <h2 className="font-poppins text-xl font-semibold text-light-text mb-4">Conquistas</h2>
        <div className="space-y-3">
            <AchievementItem isUnlocked={stats.achievements.firstWeek} title="Primeira Semana" description="Complete 7 dias consecutivos" />
            <AchievementItem isUnlocked={stats.achievements.marathoner} title="Maratonista" description="Complete 50 tarefas" />
            <AchievementItem isUnlocked={stats.achievements.focused} title="Focado" description="Estude por 10 horas" />
            <AchievementItem isUnlocked={stats.achievements.dedicated} title="Dedicado" description="Complete 15 dias consecutivos" />
        </div>
      </section>

      {/* Options Section */}
      <div className="space-y-3">
        <button className="w-full text-left bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-semibold transition-colors hover:bg-gray-50">
          <Settings className="w-5 h-5 mr-4 text-gray-500"/>
          Configurações
        </button>
        <button className="w-full text-left bg-white p-4 rounded-xl flex items-center shadow-sm text-gray-700 font-semibold transition-colors hover:bg-gray-50">
          <Share className="w-5 h-5 mr-4 text-gray-500"/>
          Convidar Amigos
        </button>
        <button onClick={handleLogout} className="w-full text-left bg-red-500 p-4 rounded-xl flex items-center shadow-lg shadow-red-500/20 text-white font-semibold transition-colors hover:bg-red-600">
          <LogOut className="w-5 h-5 mr-4"/>
          Sair da Conta
        </button>
      </div>
    </div>
  );
};

export default ProfileScreen;
