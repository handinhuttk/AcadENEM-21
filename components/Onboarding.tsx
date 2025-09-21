
import React, { useState } from 'react';
import { BookOpen, BarChart2, Bell } from './icons/Icons';

interface OnboardingProps {
  onComplete: () => void;
}

const onboardingSteps = [
  {
    icon: <BookOpen className="w-24 h-24 text-primary" />,
    title: 'Plano de 21 dias intensivos',
    description: 'Um cronograma completo e focado para você cobrir as matérias mais importantes para o ENEM.'
  },
  {
    icon: <Bell className="w-24 h-24 text-primary" />,
    title: 'Lembretes inteligentes',
    description: 'Receba notificações na hora certa para não perder nenhum momento de estudo.'
  },
  {
    icon: <BarChart2 className="w-24 h-24 text-primary" />,
    title: 'Acompanhe seu progresso',
    description: 'Veja sua evolução diária e por matéria, mantendo a motivação em alta até o dia da prova.'
  }
];

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const handleNext = () => {
    if (step < onboardingSteps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="bg-light-bg min-h-screen flex items-center justify-center font-sans">
      <div className="relative w-full max-w-sm h-[800px] max-h-[90vh] bg-light-bg rounded-3xl shadow-2xl overflow-hidden flex flex-col p-6 text-center justify-between">
        <div className="absolute top-6 right-6">
          <button onClick={onComplete} className="text-gray-400 font-medium text-sm">Pular</button>
        </div>
        
        <div className="flex flex-col items-center justify-center flex-grow mt-8">
          <div className="mb-8">
            {onboardingSteps[step].icon}
          </div>
          <h1 className="font-poppins text-2xl font-bold text-light-text mb-4">{onboardingSteps[step].title}</h1>
          <p className="text-gray-500 px-4">{onboardingSteps[step].description}</p>
        </div>

        <div className="pb-4">
          <div className="flex justify-center space-x-2 mb-8">
            {onboardingSteps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === step ? 'bg-primary w-6' : 'bg-gray-300'}`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 hover:bg-opacity-90 transition-all duration-300"
          >
            {step === onboardingSteps.length - 1 ? 'Começar a jornada!' : 'Próximo'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
