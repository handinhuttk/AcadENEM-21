import { Task, Subject, SubjectName, SubjectContent } from './types';

export const SUBJECTS: Subject[] = [
  { name: SubjectName.Matematica, emoji: '🔢', color: 'text-blue-500', bgColor: 'bg-blue-100' },
  { name: SubjectName.Linguagens, emoji: '📝', color: 'text-orange-500', bgColor: 'bg-orange-100' },
  { name: SubjectName.Redacao, emoji: '✍️', color: 'text-red-500', bgColor: 'bg-red-100' },
  { name: SubjectName.Humanas, emoji: '🌍', color: 'text-green-500', bgColor: 'bg-green-100' },
  { name: SubjectName.Natureza, emoji: '🔬', color: 'text-purple-500', bgColor: 'bg-purple-100' },
];

export const PREMIUM_RESOURCES = [
  {
    title: '30 Modelos de Redação',
    icon: '✍️',
    color: '#FFD700',
    description: 'Acesse modelos de redação nota 1000 para se inspirar e aprender as melhores estruturas.'
  },
  {
    title: 'Grupo VIP Telegram',
    icon: '🤫',
    color: '#0088CC',
    description: 'Entre para nosso grupo exclusivo, tire dúvidas com professores e receba dicas diárias.'
  },
  {
    title: 'Técnicas de Memorização',
    icon: '🚀',
    color: '#6A0DAD',
    description: 'Aprenda métodos cientificamente comprovados para nunca mais esquecer o que estudou.'
  },
];


export const SUBJECT_CONTENT: { [key in SubjectName]: SubjectContent } = {
  [SubjectName.Matematica]: {
    color: '#4361EE',
    emoji: '📊',
    modules: [
      {
        name: 'Álgebra',
        topics: [
          { id: 'm1', name: 'Funções de 1º e 2º Grau', videoUrl: 'https://www.youtube.com/watch?v=pkQpGMhA_pI', theory: 'Uma função é uma regra que relaciona cada elemento de um conjunto (domínio) a um único elemento de outro conjunto (contradomínio). As de 1º e 2º grau são fundamentais para modelar situações do cotidiano.', tips: ['Pratique a construção de gráficos.', 'Entenda o que cada coeficiente (a, b, c) significa visualmente.', 'Resolva problemas de aplicação.'] },
          { id: 'm2', name: 'Equações e Sistemas Lineares', videoUrl: 'https://www.youtube.com/watch?v=2ImHqgqONkA', theory: 'Equações são igualdades que envolvem uma ou mais incógnitas. Sistemas lineares são conjuntos de equações que devem ser resolvidas simultaneamente.', tips: ['Domine os métodos de substituição e adição.', 'Interprete o significado geométrico das soluções.'] },
        ],
      },
      {
        name: 'Geometria',
        topics: [
          { id: 'm3', name: 'Geometria Plana e Espacial', videoUrl: 'https://www.youtube.com/watch?v=rdO0fB8HAA4', theory: 'A geometria plana estuda figuras bidimensionais (quadrados, triângulos), enquanto a espacial lida com sólidos tridimensionais (cubos, esferas).', tips: ['Memorize as fórmulas de área e volume.', 'Desenhe as figuras para visualizar melhor o problema.'] },
        ]
      },
      {
        name: 'Matemática Financeira e Estatística',
        topics: [
          { id: 'm4', name: 'Porcentagem e Juros', videoUrl: 'https://www.youtube.com/watch?v=8gYn2y1Up44', theory: 'Porcentagem é uma medida de razão com base 100. Juros (simples e compostos) são a base para entender investimentos e dívidas.', tips: ['Transforme porcentagens em decimais para facilitar os cálculos.', 'Entenda a diferença crucial entre juros simples e compostos.'] },
          { id: 'm5', name: 'Probabilidade e Estatística', videoUrl: 'https://www.youtube.com/watch?v=RHiHeC9GVYI', theory: 'Estatística organiza e analisa dados (média, moda, mediana). Probabilidade mede a chance de um evento ocorrer.', tips: ['Comece com o espaço amostral.', 'Diferencie média, mediana e moda e quando usar cada uma.'] },
        ]
      }
    ],
  },
  [SubjectName.Linguagens]: {
    color: '#FF9E64',
    emoji: '📚',
    modules: [{
        name: 'Tópicos Principais',
        topics: [
            { id: 'l1', name: 'Interpretação de Texto', videoUrl: 'https://youtube.com/playlist?list=PLK7cFfdRZoeQZ-7m4kCKPm0d4wNkafpXK', theory: 'A habilidade de interpretar textos é crucial para o ENEM. Envolve compreender o que está explícito e implícito, identificar a tese central, argumentos e a finalidade do texto.', tips: ['Leia o enunciado antes do texto.', 'Identifique o gênero textual (notícia, charge, poema).', 'Sublinhe as ideias principais de cada parágrafo.'] },
            { id: 'l2', name: 'Figuras de Linguagem', videoUrl: 'https://youtu.be/V4Y5IRlTSTc', theory: 'São recursos expressivos que desviam da norma padrão da língua para criar efeitos de sentido. As mais comuns são metáfora, metonímia, ironia e hipérbole.', tips: ['Crie um mapa mental com as principais figuras.', 'Busque exemplos em músicas e poemas.', 'Entenda o efeito que cada figura causa no texto.'] },
            { id: 'l3', name: 'Modernismo no Brasil', videoUrl: 'https://youtu.be/6tI5N8ckq6E', theory: 'Movimento literário e artístico do século XX que buscou romper com o tradicionalismo. Dividido em três fases, valorizou a identidade nacional e a liberdade de expressão.', tips: ['Conecte as características do Modernismo com o contexto histórico.', 'Foque nos principais autores de cada fase (Mário de Andrade, Oswald de Andrade, Drummond).', 'Analise poemas e obras icônicas.'] },
            { id: 'l4', name: 'Gramática Aplicada ao Texto', videoUrl: 'https://youtube.com/playlist?list=PLK7cFfdRZoeTana4dD3xZ4y9c2y0d5k2Z', theory: 'O ENEM cobra gramática de forma contextualizada. É essencial entender o papel da pontuação, crase, regência e concordância na construção do sentido do texto.', tips: ['Não decore regras, entenda a função.', 'Refaça questões antigas analisando o porquê dos erros.', 'Leia muito para internalizar as normas.'] },
        ]
    }],
  },
  [SubjectName.Redacao]: {
    color: '#e74c3c',
    emoji: '✍️',
    modules: [{
        name: 'Estrutura e Argumentação',
        topics: [
          { id: 'r1', name: 'Estrutura Dissertativa', videoUrl: 'https://youtu.be/v3G8DkL6F3I', theory: 'O texto dissertativo-argumentativo é composto por introdução (tese), desenvolvimento (argumentos) e conclusão (proposta de intervenção). Cada parte tem uma função específica.', tips: ['Crie um "esqueleto" de redação para usar como base.', 'A introdução deve apresentar o tema e a sua tese de forma clara.', 'Garanta que cada parágrafo de desenvolvimento defenda um argumento.'] },
          { id: 'r2', name: 'Técnicas de Argumentação', videoUrl: 'https://youtu.be/0k2mFr_Tj0c', theory: 'Argumentar é defender um ponto de vista com fundamentos. Estratégias comuns incluem argumento de autoridade, exemplificação, comparação e relação de causa e consequência.', tips: ['Para cada argumento, pergunte-se "por quê?".', 'Use dados estatísticos e fatos históricos para fortalecer sua posição.', 'Evite generalizações e senso comum.'] },
          { id: 'r3', name: 'Repertório Sociocultural', videoUrl: 'https://youtu.be/n344I8b_sPA', theory: 'É o conjunto de conhecimentos de diversas áreas (filosofia, história, sociologia, artes) que você pode usar para fundamentar sua argumentação. Demonstra pensamento crítico e autoria.', tips: ['Crie um "banco de citações" por eixo temático (saúde, educação, meio ambiente).', 'Assista a filmes e documentários sobre temas atuais.', 'Leia artigos de opinião de bons portais de notícias.'] },
          { id: 'r4', name: 'Proposta de Intervenção', videoUrl: 'https://youtu.be/N-c_i6qrIeE', theory: 'A conclusão da redação do ENEM exige uma proposta detalhada que solucione o problema discutido. Deve conter 5 elementos: Agente, Ação, Meio/Modo, Finalidade e Detalhamento.', tips: ['Seja específico: evite propostas vagas como "conscientizar a população".', 'Pense em ações viáveis e concretas.', 'Revise sua proposta para garantir que os 5 elementos estão presentes.'] },
        ]
    }],
  },
  [SubjectName.Humanas]: {
    color: '#06D6A0',
    emoji: '🌍',
    modules: [{
        name: 'História e Geografia',
        topics: [
          { id: 'h1', name: 'Brasil Colônia e Império', videoUrl: 'https://youtube.com/playlist?list=PL_EAD_2-ubDB-h4dZ-SJb4n-25V_e4XG5', theory: 'Períodos fundamentais da formação do Brasil. A Colônia foi marcada pela exploração econômica e escravidão. O Império pela consolidação do Estado-Nação e por conflitos políticos e sociais.', tips: ['Entenda os ciclos econômicos (pau-brasil, cana-de-açúcar, ouro).', 'Relacione a escravidão com as desigualdades sociais atuais.', 'Compreenda o processo que levou à Independência e à Proclamação da República.'] },
          { id: 'h2', name: 'Globalização e Geopolítica', videoUrl: 'https://youtu.be/1gskA53w2Lg', theory: 'A Globalização é a intensificação das trocas (econômicas, culturais, de informação) em escala mundial. A Geopolítica estuda as relações de poder entre os Estados no cenário internacional.', tips: ['Analise os prós e contras da globalização.', 'Esteja atento aos principais conflitos e alianças geopolíticas atuais.', 'Entenda o papel dos blocos econômicos (Mercosul, União Europeia).'] },
        ]
      }, {
        name: 'Filosofia e Sociologia',
        topics: [
          { id: 'h3', name: 'Filosofia: Ética e Política', videoUrl: 'https://youtu.be/d7_2G3j8yHw', theory: 'A Ética reflete sobre os princípios que guiam as ações humanas (o que é certo e errado). A Filosofia Política questiona as formas de poder, governo e justiça.', tips: ['Conheça as ideias de filósofos-chave como Platão, Aristóteles, Maquiavel e Kant.', 'Aplique conceitos filosóficos para analisar questões contemporâneas (ex: fake news, bioética).', 'Diferencie ética de moral.'] },
          { id: 'h4', name: 'Sociologia: Trabalho e Cidadania', videoUrl: 'https://youtu.be/4e-I3aax2gU', theory: 'A Sociologia estuda a sociedade e suas transformações. Os conceitos de trabalho (e suas mudanças ao longo do tempo) e cidadania (direitos e deveres) são centrais para entender o mundo contemporâneo.', tips: ['Entenda as visões de Durkheim, Weber e Marx sobre a sociedade.', 'Analise as novas formas de trabalho (uberização, home office).', 'Reflita sobre os avanços e desafios da cidadania no Brasil.'] },
        ]
    }],
  },
  [SubjectName.Natureza]: {
    color: '#9D4EDD',
    emoji: '🔬',
    modules: [{
        name: 'Biologia e Química',
        topics: [
          { id: 'n1', name: 'Ecologia e Meio Ambiente', videoUrl: 'https://youtube.com/playlist?list=PLM-AKeiI-w1D-IKyv6-b-YIv02G8Q-Z4l', theory: 'Ecologia estuda a relação dos seres vivos entre si e com o ambiente. Temas como ciclos biogeoquímicos, cadeias alimentares e impactos ambientais (desmatamento, aquecimento global) são frequentes.', tips: ['Entenda os conceitos de ecossistema, comunidade e população.', 'Esteja por dentro dos principais problemas ambientais do Brasil e do mundo.', 'Saiba diferenciar os biomas brasileiros.'] },
          { id: 'n2', name: 'Química Orgânica', videoUrl: 'https://youtube.com/playlist?list=PL0L2sZ0_A2g07T2pg12s-aE-V82j8zWv6', theory: 'É o estudo dos compostos de carbono. Foca em identificar as funções orgânicas (álcool, cetona, ácido carboxílico), nomear compostos e entender suas principais reações.', tips: ['Aprenda a identificar as funções orgânicas pela estrutura.', 'Pratique a nomenclatura (IUPAC).', 'Conecte as funções orgânicas com o cotidiano (combustíveis, polímeros, medicamentos).'] },
        ]
    }, {
        name: 'Física',
        topics: [
          { id: 'n3', name: 'Mecânica: Cinemática e Leis de Newton', videoUrl: 'https://youtube.com/playlist?list=PLTPg64KdGgYgryMM13T0z-TOLTcM2k2ST', theory: 'A Mecânica é a base da Física. A Cinemática descreve o movimento (velocidade, aceleração) sem se preocupar com as causas, enquanto a Dinâmica (Leis de Newton) explica por que os corpos se movem.', tips: ['Domine as equações do MRU e MRUV.', 'Entenda o princípio da inércia, a relação entre força e aceleração e a lei da ação e reação.', 'Saiba aplicar as leis de Newton em problemas com planos inclinados e forças de atrito.'] },
          { id: 'n4', name: 'Genética e Evolução', videoUrl: 'https://youtu.be/uStk71FwN00', theory: 'Genética estuda a hereditariedade (Leis de Mendel). Evolução explica a diversidade da vida e os mecanismos de seleção natural e adaptação (Darwinismo, Neodarwinismo).', tips: ['Pratique a resolução de heredogramas e quadros de Punnett.', 'Entenda os conceitos de gene, alelo, homozigoto e heterozigoto.', 'Diferencie as teorias de Lamarck e Darwin.'] },
        ]
    }],
  },
};


export const INITIAL_TASKS: Task[] = [
  // Dia 1
  { id: 1, day: 1, text: 'Revisão de Funções de 1º e 2º Grau', time: 60, subject: SubjectName.Matematica, completed: false },
  { id: 2, day: 1, text: 'Interpretação de Texto: Artigos de Opinião', time: 45, subject: SubjectName.Linguagens, completed: false },
  { id: 3, day: 1, text: 'Estrutura da Dissertação-Argumentativa', time: 50, subject: SubjectName.Redacao, completed: false },
  { id: 4, day: 1, text: 'Brasil Colônia: Ciclo do Açúcar', time: 40, subject: SubjectName.Humanas, completed: false },

  // Dia 2
  { id: 5, day: 2, text: 'Exercícios de Porcentagem e Juros Simples', time: 70, subject: SubjectName.Matematica, completed: false },
  { id: 6, day: 2, text: 'Figuras de Linguagem: Metáfora e Metonímia', time: 30, subject: SubjectName.Linguagens, completed: false },
  { id: 7, day: 2, text: 'Biologia: Ciclos Biogeoquímicos', time: 55, subject: SubjectName.Natureza, completed: false },

  // Dia 3
  { id: 8, day: 3, text: 'Planejamento de Tese e Argumentos', time: 60, subject: SubjectName.Redacao, completed: false },
  { id: 9, day: 3, text: 'Física: Cinemática (MRU e MRUV)', time: 75, subject: SubjectName.Natureza, completed: false },
  { id: 10, day: 3, text: 'Geografia: Climas do Brasil', time: 45, subject: SubjectName.Humanas, completed: false },
  
  // Adicionando mais tarefas para preencher o plano
  { id: 11, day: 4, text: 'Geometria Plana: Áreas e Perímetros', time: 60, subject: SubjectName.Matematica, completed: false },
  { id: 12, day: 5, text: 'Química: Estequiometria', time: 80, subject: SubjectName.Natureza, completed: false },
  { id: 13, day: 6, text: 'História: Revolução Industrial', time: 50, subject: SubjectName.Humanas, completed: false },
  { id: 14, day: 7, text: 'Redação: Proposta de Intervenção', time: 60, subject: SubjectName.Redacao, completed: false },
  { id: 15, day: 8, text: 'Probabilidade e Análise Combinatória', time: 70, subject: SubjectName.Matematica, completed: false },
  { id: 16, day: 9, text: 'Literatura: Modernismo no Brasil', time: 50, subject: SubjectName.Linguagens, completed: false },
  { id: 17, day: 10, text: 'Filosofia: Contratualistas', time: 45, subject: SubjectName.Humanas, completed: false },
  { id: 18, day: 11, text: 'Física: Leis de Newton', time: 60, subject: SubjectName.Natureza, completed: false },
  { id: 19, day: 12, text: 'Redação: Simulado com Tema Atual', time: 90, subject: SubjectName.Redacao, completed: false },
  { id: 20, day: 13, text: 'Matemática Financeira', time: 50, subject: SubjectName.Matematica, completed: false },
  { id: 21, day: 14, text: 'Biologia: Genética Mendeliana', time: 70, subject: SubjectName.Natureza, completed: false },
  { id: 22, day: 15, text: 'Sociologia: Movimentos Sociais', time: 40, subject: SubjectName.Humanas, completed: false },
  { id: 23, day: 16, text: 'Gramática: Crase e Pontuação', time: 45, subject: SubjectName.Linguagens, completed: false },
  { id: 24, day: 17, text: 'Química Orgânica: Funções Oxigenadas', time: 60, subject: SubjectName.Natureza, completed: false },
  { id: 25, day: 18, text: 'Geografia: Globalização', time: 50, subject: SubjectName.Humanas, completed: false },
  { id: 26, day: 19, text: 'Revisão Geral de Humanas', time: 120, subject: SubjectName.Humanas, completed: false },
  { id: 27, day: 20, text: 'Revisão Geral de Natureza', time: 120, subject: SubjectName.Natureza, completed: false },
  { id: 28, day: 21, text: 'Simulado Final ENEM', time: 180, subject: SubjectName.Linguagens, completed: false },
  { id: 29, day: 21, text: 'Descanso e Preparação Mental', time: 60, subject: SubjectName.Redacao, completed: false }
];