import { ContentData } from './types';

export const CONTENT: ContentData = {
  nav: [
    { id: 'structure', label: 'LUX COMO ESTRUTURA' },
    { id: 'projects', label: 'PROJETOS' },
    { id: 'services', label: 'SERVIÇOS' },
    { id: 'process', label: 'PROCESSO' },
    { id: 'institutional', label: 'INSTITUCIONAL' },
  ],
  hero: {
    title: ['LUX', 'FRAME'],
    subtitle: 'Intervenções urbanas baseadas em luz',
    description: 'Projeção mapeada & laser',
  },
  intro: {
    title: 'LUX COMO ESTRUTURA',
    paragraphs: [
      'O Lux Frame é um projeto de arte e tecnologia dedicado a intervenções audiovisuais em espaço urbanos.',
      'Por meio de projeção mapeada e laser, investigamos a luz como matéria, tempo e arquitetura, transformando fachadas, paisagens e estruturas da cidade em quadros temporários de imagem e ritmo.'
    ],
    tagline: ['Cada espaço é um frame.', 'Cada frame, uma experiência.'],
  },
  projects: [
    {
      id: 'p1',
      title: 'ARQUITETURA',
      location: 'Campinas',
      year: '2023',
      description: 'Projeção de vídeo arte abstrata explorando a volumetria da fachada do edifício.',
      category: 'VIDEO MAPPING',
      // CAD Vector/Wireframe Architecture illustration
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop',
    },
    {
      id: 'p2',
      title: 'PROJEÇÃO EM CATEDRAL',
      location: 'Valinhos',
      year: '2024',
      description: 'Video arte projetada nas colunas e paredes externas da fachada da igreja.',
      category: 'PROJEÇÃO MONUMENTAL',
      // Abstract Art / Digital Stained Glass effect
      image: 'https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=1000&auto=format&fit=crop',
    },
    {
      id: 'p3',
      title: 'PRISMA',
      location: 'Paulínia',
      year: '2024',
      description: 'Instalações de vídeo arte interna criando ambientes imersivos.',
      category: 'INSTALAÇÃO INDOOR',
      // Abstract Video Art / Digital Fluidity
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
    },
     {
      id: 'p4',
      title: 'NEON FLUX',
      location: 'São Paulo',
      year: '2023',
      description: 'Apresentações musicais e eventos com sincronia audiovisual em tempo real.',
      category: 'LIVE PERFORMANCE',
      // Concert/Laser event
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000&auto=format&fit=crop',
    },
  ],
  process: {
    title: 'PROCESSO',
    steps: [
      { id: 1, text: 'Leitura do espaço' },
      { id: 2, text: 'Estudos de luz e imagem' },
      { id: 3, text: 'Desenvolvimento de conteúdo audiovisual' },
      { id: 4, text: 'Projeção mapeada e/ou laser' },
      { id: 5, text: 'Intervenção ao vivo ou instalação' },
    ],
  },
  services: [
    {
      id: 'laser-mapping',
      title: 'LASER MAPPING',
      description: 'Desenho vetorial de alta precisão projetado sobre superfícies arquitetônicas, delineando arestas e criando volumes de luz tangível.',
    },
    {
      id: 'projection-mapping',
      title: 'PROJEÇÃO MAPEADA',
      description: 'Transformação de objetos tridimensionais em superfícies de exibição de vídeo dinâmica, alterando a percepção da realidade.',
    },
    {
      id: 'graphic-laser',
      title: 'LASER GRÁFICO',
      description: 'Sistemas de laser para desenho de formas geométricas, textos e logotipos com fidelidade extrema e brilho intenso.',
    },
    {
      id: 'immersive',
      title: 'INSTALAÇÕES',
      description: 'Criação de ambientes imersivos que utilizam luz, som e tecnologia para envolver o espectador em uma narrativa sensorial.',
    },
    {
      id: 'rental',
      title: 'LOCAÇÃO DE EQUIPAMENTOS',
      description: 'Locação de projetores de alta performance e sistemas de laser para eventos corporativos e artísticos.',
    }
  ],
  institutional: {
    title: 'INSTITUCIONAL',
    text: 'O Lux Frame atua em festivais, programações culturais, museus e eventos. Unindo tecnologia de ponta e pesquisa estética, criamos narrativas que ressignificam a arquitetura e o espaço público através da luz.',
  },
  contact: {
    title: 'CONTATO',
    phones: [
      { name: 'Thiago Toshio', number: '5519996298681', display: '+55 (19) 9 9629-8681' },
      { name: 'Akiu', number: '5511998031515', display: '+55 (11) 9 9803-1515' }
    ],
    social: '@luxframe.br',
  },
};