export const CONTACT_INFO = {
  city: 'Toledo - MG',
  address: 'Rua São Francisco de Assis, 585 — Toledo, MG · CEP 37630-000',
  shortAddress: 'Rua São Francisco de Assis, 585 · Toledo - MG',
  phoneDisplay: '(35) 99772-0709',
  whatsappDigits: '5535997720709',
  instagramHandle: '@macielfitacademia',
  instagramUrl: 'https://www.instagram.com/macielfitacademia/',
};

export const NAV_LINKS = [
  { label: 'Nosso Espaço', href: '#estrutura' },
  { label: 'Treino 3D', href: '#treino-3d' },
  { label: 'Runners', href: '#runners' },
  { label: 'Planos', href: '#planos' },
  { label: 'Contato', href: '#contato' },
];

export const GYM_SPACES = [
  {
    id: 'musculacao',
    tag: 'Equipamentos 2026',
    title: 'Salão de Musculação',
    description:
      'Máquinas modernas da linha R1 Fitness, área completa de pesos livres e professores presentes no salão para orientar cada exercício.',
    highlights: [
      'Linha profissional R1 Fitness e pesos livres completos',
      'Acompanhamento constante de profissionais capacitados',
    ],
    imageKey: 'musculacao',
  },
  {
    id: 'cardio',
    tag: 'Treinamento Híbrido',
    title: 'Cardio, ClimbMill & Funcional',
    description:
      'Esteiras, bikes, escada simuladora ClimbMill e espaço funcional para combinar força, fôlego e definição no mesmo treino.',
    highlights: [
      'Nova escada simuladora ClimbMill e esteiras modernas',
      'Treinamento Híbrido unindo Musculação + Funcional',
    ],
    imageKey: 'cardio',
  },
  {
    id: 'studio',
    tag: 'Evolução Contínua',
    title: 'Atendimento & Saúde',
    description:
      'Treinos montados sob medida para o seu ritmo, em um ambiente climatizado e integrado ao ecossistema Clínica Maciel.',
    highlights: [
      'Fichas personalizadas com atualização periódica',
      'Parceria Clínica Maciel (Saúde & Estética Avançada)',
    ],
    imageKey: 'studio',
  },
];

export const PLANS = [
  {
    id: 'mensal',
    name: 'Plano Start',
    badge: 'Mensal',
    price: '129',
    cents: ',90',
    period: '/mês',
    description: 'Liberdade total para começar a treinar hoje mesmo.',
    featured: false,
    features: [
      'Musculação e zona cardio livres',
      'Montagem de treino personalizada',
      'Suporte de professores no salão',
    ],
    cta: 'Escolher Start',
  },
  {
    id: 'anual',
    name: 'Plano Gold',
    badge: 'Mais Escolhido',
    price: '99',
    cents: ',90',
    period: '/mês',
    description: 'A experiência completa da Maciel Fit com o melhor valor.',
    featured: true,
    features: [
      'Musculação, Cardio e Treinamento Híbrido',
      'Novos equipamentos 2026 (R1 Fitness e ClimbMill)',
      'Atualização periódica de ficha e acompanhamento',
      'Integração à comunidade MacielFit Runners',
    ],
    cta: 'Quero o Plano Gold',
  },
  {
    id: 'wellhub',
    name: 'Wellhub (Gympass)',
    badge: 'Basic+',
    price: 'Basic',
    cents: '',
    period: 'ou superior',
    description: 'Use seu benefício corporativo sem precisar agendar antes.',
    featured: false,
    features: [
      'Aceito a partir do plano Basic',
      'Sem agendamento prévio',
      'Acesso completo ao salão e cardio',
    ],
    cta: 'Treinar com Wellhub',
  },
];

export const OPENING_HOURS = [
  { days: 'Segunda a Sexta', hours: '05:30 às 21:00' },
  { days: 'Sábados', hours: '07:00 às 13:00' },
  { days: 'Domingos', hours: 'Fechado' },
];
