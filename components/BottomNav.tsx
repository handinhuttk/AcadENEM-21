
import React from 'react';
import { Calendar, BarChart, Book, User } from './icons/Icons';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: 'hoje', label: 'Hoje', icon: Calendar },
  { id: 'plano', label: 'Plano', icon: BarChart },
  { id: 'materias', label: 'Matérias', icon: Book },
  { id: 'perfil', label: 'Perfil', icon: User },
];

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-light-card border-t border-light-border h-20 flex justify-around items-center rounded-b-3xl">
      {navItems.map(item => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center w-1/4 transition-all duration-300 ease-in-out transform ${isActive ? '-translate-y-1' : ''}`}
          >
            <item.icon className={`w-6 h-6 mb-1 ${isActive ? 'text-primary' : 'text-gray-400'}`} />
            <span className={`text-xs font-medium ${isActive ? 'text-primary' : 'text-gray-500'}`}>
              {item.label}
            </span>
            {isActive && <div className="w-1 h-1 bg-primary rounded-full mt-1"></div>}
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;
