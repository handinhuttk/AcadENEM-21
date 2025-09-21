import React, { useState, useMemo } from 'react';
import { Task, SubjectName, Topic } from '../types';
import { PREMIUM_RESOURCES, SUBJECT_CONTENT } from '../constants';
import { Check, ArrowLeft, Search } from '../components/icons/Icons';
import CircularProgress from '../components/CircularProgress';

// --- Helper for Premium Gradients ---
const premiumGradients: { [key: string]: string } = {
  '30 Modelos de Redação': 'linear-gradient(135deg, #FFD700, #D4AF37)',
  'Grupo VIP Telegram': 'linear-gradient(135deg, #0088CC, #006699)',
  'Técnicas de Memorização': 'linear-gradient(135deg, #6A0DAD, #4B0082)',
};

// --- Premium Modal Component ---
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  icon: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, icon, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-light-card rounded-2xl p-6 w-full max-w-sm text-center shadow-xl" onClick={e => e.stopPropagation()}>
        <span className="text-4xl mb-4 inline-block">{icon}</span>
        <h2 className="font-poppins text-xl font-bold text-light-text mb-2">{title}</h2>
        <div className="text-gray-500 mb-6">{children}</div>
        <button onClick={onClose} className="w-full bg-primary text-white font-bold py-3 rounded-xl shadow-lg shadow-primary/30 hover:bg-opacity-90 transition-all duration-300">Entendido!</button>
      </div>
    </div>
  );
};

// --- Topic Detail Modal ---
interface TopicDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    content: { subject: SubjectName; topic: Topic } | null;
    onToggleComplete: (subject: SubjectName, topicId: string) => void;
    isCompleted: boolean;
}

const TopicDetailModal: React.FC<TopicDetailModalProps> = ({ isOpen, onClose, content, onToggleComplete, isCompleted }) => {
    if (!isOpen || !content) return null;

    const { subject, topic } = content;
    const subjectData = SUBJECT_CONTENT[subject];

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-end justify-center z-50" onClick={onClose}>
            <div className="bg-light-bg rounded-t-3xl p-6 w-full max-w-sm h-[85vh] flex flex-col shadow-xl" onClick={e => e.stopPropagation()}>
                <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-4"></div>
                <h2 className="font-poppins text-2xl font-bold text-light-text mb-4">{topic.name}</h2>
                
                <div className="flex-1 overflow-y-auto space-y-5 pr-2">
                    {topic.theory && (
                        <section>
                            <h3 className="font-poppins font-semibold text-light-text mb-2">🧠 Teoria Resumida</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">{topic.theory}</p>
                        </section>
                    )}
                    {topic.videoUrl && (
                         <section>
                            <h3 className="font-poppins font-semibold text-light-text mb-2">🎬 Videoaula Recomendada</h3>
                            <a href={topic.videoUrl} target="_blank" rel="noopener noreferrer" className="w-full bg-light-card p-4 rounded-lg flex justify-between items-center shadow-sm hover:bg-gray-100 transition-colors">
                                <span>Assistir no YouTube</span>
                                <span className="text-xl">➡️</span>
                            </a>
                        </section>
                    )}
                    {topic.tips && topic.tips.length > 0 && (
                        <section>
                            <h3 className="font-poppins font-semibold text-light-text mb-2">💡 Dicas de Estudo</h3>
                            <ul className="space-y-2">
                                {topic.tips.map((tip, index) => (
                                    <li key={index} className="flex items-start">
                                        <span className="text-primary mr-2 mt-1">✓</span>
                                        <span className="text-gray-600 text-sm">{tip}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </div>

                <div className="mt-6">
                    <button
                        onClick={() => { onToggleComplete(subject, topic.id); onClose(); }}
                        className="w-full text-white font-bold py-4 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center"
                        style={{ backgroundColor: isCompleted ? '#06D6A0' : subjectData.color }}
                    >
                        {isCompleted ? 'Tópico Concluído!' : 'Marcar como Concluído'}
                    </button>
                </div>
            </div>
        </div>
    );
};


// --- Main Subjects Screen ---
interface SubjectsScreenProps {
  tasks: Task[];
}

const SubjectsScreen: React.FC<SubjectsScreenProps> = ({ tasks }) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectName | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', icon: '', description: ''});
  const [viewingTopic, setViewingTopic] = useState<{ subject: SubjectName, topic: Topic } | null>(null);
  
  const [topicCompletion, setTopicCompletion] = useState(() => {
    const initialState: { [key in SubjectName]?: { [topicId: string]: boolean } } = {};
    Object.values(SubjectName).forEach(name => {
      const content = SUBJECT_CONTENT[name];
      if (content) {
        initialState[name] = content.modules.flatMap(m => m.topics).reduce((acc, topic) => {
          acc[topic.id] = false;
          return acc;
        }, {} as { [topicId: string]: boolean });
      }
    });
    return initialState;
  });

  const handleToggleTopic = (subject: SubjectName, topicId: string) => {
    setTopicCompletion(prev => ({
      ...prev,
      [subject]: { ...prev[subject], [topicId]: !prev[subject]?.[topicId] }
    }));
  };

  const handleOpenModal = (resource: typeof PREMIUM_RESOURCES[0]) => {
    setModalContent(resource);
    setIsModalOpen(true);
  };
  
  const allSubjectsProgress = useMemo(() => {
    const progress: { [key: string]: { completed: number; total: number; percentage: number } } = {};
    Object.entries(SUBJECT_CONTENT).forEach(([name, data]) => {
        const subjectName = name as SubjectName;
        const allTopics = data.modules.flatMap(m => m.topics);
        const completedCount = allTopics.filter(topic => topicCompletion[subjectName]?.[topic.id]).length;
        const totalCount = allTopics.length;
        progress[subjectName] = {
            completed: completedCount,
            total: totalCount,
            percentage: totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0,
        };
    });
    return progress;
  }, [topicCompletion]);

  const overallProgress = useMemo(() => {
    let totalCompleted = 0;
    let totalTopics = 0;
    Object.values(allSubjectsProgress).forEach(p => {
        totalCompleted += p.completed;
        totalTopics += p.total;
    });
    return totalTopics > 0 ? Math.round((totalCompleted / totalTopics) * 100) : 0;
  }, [allSubjectsProgress]);


  if (selectedSubject) {
    const subjectData = SUBJECT_CONTENT[selectedSubject];
    const progressData = allSubjectsProgress[selectedSubject];
    return (
      <div className="p-6 h-full flex flex-col">
        <header className="flex items-center mb-6">
          <button onClick={() => setSelectedSubject(null)} className="mr-4 p-2 rounded-full hover:bg-gray-100">
            <ArrowLeft className="w-6 h-6 text-light-text" />
          </button>
          <h1 className="font-poppins text-3xl font-bold text-light-text">{selectedSubject}</h1>
        </header>

        <div className="mb-6 bg-light-card p-4 rounded-xl">
            <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-light-text">Progresso</span>
                <span className="font-bold" style={{color: subjectData.color}}>{progressData.completed}/{progressData.total} tópicos</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressData.percentage}%`, backgroundColor: subjectData.color }}></div>
            </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {subjectData.modules.map((module) => (
            <section key={module.name} className="mb-4">
              <h2 className="font-poppins font-semibold text-light-text mb-3">{module.name}</h2>
              {module.topics.map((topic) => {
                 const isCompleted = !!topicCompletion[selectedSubject]?.[topic.id];
                 return (
                    <div key={topic.id} className="bg-light-card p-3 rounded-xl mb-3 flex items-center justify-between cursor-pointer" onClick={() => setViewingTopic({ subject: selectedSubject, topic })}>
                      <div className="flex items-center">
                         <div onClick={(e) => { e.stopPropagation(); handleToggleTopic(selectedSubject, topic.id); }} className={`w-6 h-6 flex-shrink-0 rounded-md border-2 transition-all duration-300 flex items-center justify-center cursor-pointer mr-4 ${isCompleted ? 'border-transparent' : 'border-gray-300'}`} style={{ backgroundColor: isCompleted ? subjectData.color : 'transparent' }}>
                           {isCompleted && <Check className="w-4 h-4 text-white" />}
                         </div>
                         <span className={`font-medium text-light-text ${isCompleted ? 'line-through text-gray-400' : ''}`}>{topic.name}</span>
                      </div>
                      <span className="text-2xl" title="Ver Videoaula">🎬</span>
                    </div>
                )
              })}
            </section>
          ))}
        </div>
        <TopicDetailModal
            isOpen={!!viewingTopic}
            onClose={() => setViewingTopic(null)}
            content={viewingTopic}
            onToggleComplete={handleToggleTopic}
            isCompleted={!!(viewingTopic && topicCompletion[viewingTopic.subject]?.[viewingTopic.topic.id])}
        />
      </div>
    );
  }

  return (
    <div className="p-6">
      <style>{`
        @keyframes card-fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .card-animate { opacity: 0; animation: card-fade-in 0.5s ease forwards; }
      `}</style>
      <header className="flex justify-between items-center mb-4">
        <h1 className="font-poppins text-3xl font-bold text-light-text">Matérias</h1>
        <button className="p-2 rounded-full hover:bg-gray-100"><Search className="w-6 h-6 text-gray-500" /></button>
      </header>

      <div className="mb-6">
        <p className="text-sm text-gray-500 mb-1">Progresso Geral</p>
        <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full transition-all duration-500" style={{ width: `${overallProgress}%` }}></div>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="font-poppins text-xl font-semibold text-light-text mb-4">Matérias do ENEM</h2>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(SUBJECT_CONTENT).map(([name, data], index) => {
            const subjectName = name as SubjectName;
            const progress = allSubjectsProgress[subjectName];
            return (
              <div key={name} onClick={() => setSelectedSubject(name as SubjectName)} className="card-animate group relative p-4 rounded-xl cursor-pointer transition-transform duration-300 ease-in-out shadow-sm hover:scale-[1.03] hover:shadow-lg aspect-square" style={{ backgroundColor: data.color, animationDelay: `${index * 100}ms` }}>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl"></div>
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-4xl">{data.emoji}</span>
                     <div className="relative">
                        <CircularProgress progress={progress.percentage} size={36} strokeWidth={4} color="text-white/80" />
                        <span className="absolute inset-0 flex items-center justify-center text-white text-[10px] font-bold">{progress.percentage}%</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-poppins font-bold text-white text-base">{name}</h3>
                    <p className="text-white/80 text-xs">{progress.completed} de {progress.total} tópicos</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-poppins text-xl font-semibold text-light-text mb-4">🎁 Bônus</h2>
        <div className="grid grid-cols-2 gap-4">
          {PREMIUM_RESOURCES.map((resource, index) => (
            <div key={resource.title} onClick={() => handleOpenModal(resource)} className="card-animate rounded-xl p-4 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl cursor-pointer flex flex-col items-center justify-center text-center aspect-square" style={{ backgroundImage: premiumGradients[resource.title], animationDelay: `${(Object.keys(SUBJECT_CONTENT).length + index) * 100}ms` }}>
              <span className="text-4xl mb-2">{resource.icon}</span>
              <h3 className="font-poppins font-bold text-white text-base leading-tight">{resource.title}</h3>
            </div>
          ))}
        </div>
      </section>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={modalContent.title} icon={modalContent.icon}><p>{modalContent.description}</p></Modal>
       <TopicDetailModal
            isOpen={!!viewingTopic}
            onClose={() => setViewingTopic(null)}
            content={viewingTopic}
            onToggleComplete={handleToggleTopic}
            isCompleted={!!(viewingTopic && topicCompletion[viewingTopic.subject]?.[viewingTopic.topic.id])}
        />

    </div>
  );
};

export default SubjectsScreen;