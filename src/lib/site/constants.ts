export const WHATSAPP_NUMBER = '5522999830832'
export const WHATSAPP_MESSAGE = encodeURIComponent(
  'Olá! Vi o site da Condé Tech e gostaria de saber mais sobre os planos de gestão de Social Media para a minha empresa.'
)
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

export const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Clientes', href: '#clientes' },
  { label: 'Cases', href: '#depoimentos' },

  { label: 'Sobre', href: '#sobre' },
  { label: 'FAQ', href: '#faq' },
]

export const SERVICES = [
  {
    id: 1,
    icon: 'video',
    status: 'active',
    title: 'Produção Audiovisual',
    subtitle: 'Vídeos que prendem atenção e vendem',
    description:
      'Da captação à edição, produzimos vídeos com cortes dinâmicos, ritmo envolvente e acabamento profissional. Cada entrega é pensada para o formato certo, na plataforma certa, com um único objetivo: gerar engajamento e conversão.',
    items: [
      'Reels e vídeos verticais',
      'Edição com cortes dinâmicos e trilha',
      'Roteiro e direção de cena',
      'Entrega otimizada por plataforma',
    ],
  },
  {
    id: 2,
    icon: 'smartphone',
    status: 'active',
    title: 'Gestão de Redes Sociais',
    subtitle: 'Presença que gera conexão',
    description:
      'Sua marca ativa e presente todos os dias, sem depender de "postar quando lembrar". Cuidamos do planejamento, produção e publicação do Instagram, sempre com aprovação prévia e identidade visual preservada.',
    items: [
      'Calendário editorial mensal',
      'Stories interativos e posts para o feed',
      'Legendas com copywriting',
      'Aprovação antes de publicar',
    ],
  },
  {
    id: 3,
    icon: 'pen-tool',
    status: 'active',
    title: 'Criação de Conteúdo',
    subtitle: 'Conteúdos e criativos que prendem, engajam e convertem',
    description:
      'Roteiro, copy e estratégia por trás de cada peça. Entendemos o que faz sua audiência parar de rolar o feed, com roteiros e legendas alinhados ao momento do negócio, sempre com foco em conversão.',
    items: [
      'Roteiros para Reels e vídeos',
      'Copywriting estratégico',
      'Linha editorial alinhada à marca',
      'Adaptação por público e formato',
    ],
  },
  {
    id: 4,
    icon: 'palette',
    status: 'soon',
    title: 'Branding',
    subtitle: 'Identidade com posicionamento',
    description:
      'Construção e refinamento da identidade visual e verbal da marca, com padrões claros de aplicação em todos os pontos de contato.',
    items: [],
  },
  {
    id: 5,
    icon: 'target',
    status: 'soon',
    title: 'Tráfego Pago',
    subtitle: 'Mídia com foco em retorno',
    description:
      'Campanhas estruturadas para alcançar o público certo, com acompanhamento de investimento, otimização contínua e leitura de resultados.',
    items: [],
  },
  {
    id: 6,
    icon: 'layout',
    status: 'soon',
    title: 'Landing Pages e Sites',
    subtitle: 'Presença digital que converte',
    description:
      'Páginas rápidas, responsivas e orientadas à conversão, alinhadas à identidade da marca e prontas para receber tráfego.',
    items: [],
  },
  {
    id: 7,
    icon: 'compass',
    status: 'soon',
    title: 'Consultoria Estratégica com IA',
    subtitle: 'Direção antes da execução',
    description:
      'Diagnóstico do momento do negócio, definição de prioridades e plano de ação com IA para otimizar seu tempo e sua performance digital, com metas claras e mensuráveis.',
    items: [],
  },
]

/**
 * Logos dos clientes.
 * Para atualizar: adicione o arquivo em public/logos e informe o caminho em `src`.
 * O layout normaliza o tamanho visual — nenhuma imagem é distorcida.
 */
export const CLIENTS = [
  { id: 1, name: 'Dra. Lara Montezano', src: '/logos/white/cliente-dra-lara.png' },
  { id: 2, name: 'Agosto Running', src: '/logos/white/cliente-agosto-running.png' },
  { id: 3, name: 'Anthero Motors', src: '/logos/white/cliente-anthero-motor.png' },
  { id: 4, name: 'Zap Fitness', src: '/logos/white/cliente-zap-fitness.png' },
  { id: 5, name: 'Vereador Pedro Renato', src: '/logos/white/cliente-vereador-pedro-renato.png' },
  { id: 6, name: 'Grupo A Social', src: '/logos/white/cliente-grupo-a-social.png' },
  { id: 7, name: 'Áurea Beauty', src: '/logos/white/cliente-aurea-beauty.png' },
  { id: 8, name: 'DQ Construir', src: '/logos/white/cliente-dq-construir.png' },
  { id: 9, name: 'Roth Café', src: '/logos/white/cliente-roth-cafe.png' },
  { id: 10, name: 'Matilda Café', src: '/logos/white/cliente-matilda-cafe.png' },
  { id: 11, name: 'AU Agro', src: '/logos/white/cliente-au-agro.png' },
]

/** Indicadores de credibilidade exibidos em destaque na Hero. */
export const HERO_CREDENTIALS = [
  {
    id: 'marcas',
    value: 25,
    prefix: '+',
    suffix: '',
    label: 'Empresas e marcas ativas',
    detail: 'Contas atendidas pela Condé Tech',
  },
  {
    id: 'segmentos',
    value: 10,
    prefix: '+',
    suffix: '',
    label: 'Segmentos diferentes',
    detail: 'Saúde, fitness, food, agro, imobiliário e mais',
  },
]

/**
 * Depoimentos e cases em vídeo (YouTube Shorts do canal Condé Tech).
 * Para adicionar: inclua o `videoId` do Short e os textos correspondentes.
 */
export const VIDEO_CASES = [
  {
    id: 1,
    videoId: 'fXy-v4aVI0Q',
    title: 'Conheça essa Máquina',
    client: 'Zap Fitness',
    segment: 'Academia',
    summary:
      'Vídeo de apresentação de equipamento para a Zap Fitness: captação no próprio espaço, cortes dinâmicos e formato vertical pensado para Reels — mostrando a estrutura da academia como argumento de venda.',
    highlight: 'Conteúdo de estrutura',
  },
  {
    id: 2,
    videoId: 'UaTsfDEFRlc',
    title: 'Dia do Chocolate',
    client: 'Matilda Café',
    segment: 'Cafeteria',
    summary:
      'Ativação de data comemorativa para o Matilda Café. Roteiro curto, close nos produtos e ritmo de edição para despertar desejo e levar movimento para a loja no mesmo dia.',
    highlight: 'Data comemorativa',
  },
  {
    id: 3,
    videoId: '1meRe0o6ltc',
    title: 'Loteamento do Marcelo',
    client: 'Corretor Gabriel Borges',
    segment: 'Imobiliário',
    summary:
      'Vídeo de divulgação de loteamento com direção de cena e o corretor em frente às câmeras. Conteúdo humanizado, com copy voltada a gerar contato direto no WhatsApp.',
    highlight: 'Geração de contato',
  },
  {
    id: 4,
    videoId: 'LoZchV9FaPU',
    title: 'Refeição de Realeza',
    client: 'Agosto Running & Medieval Burguer',
    segment: 'Alimentação e esporte',
    summary:
      'Campanha em parceria entre duas marcas locais: conceito criativo, produção audiovisual completa e entrega otimizada para o feed e os stories das duas contas.',
    highlight: 'Campanha em parceria',
  },
]

/** Indicadores da seção Resultados. */
export const RESULT_INDICATORS = [
  { id: 1, label: 'Contas em operação contínua', value: '10', hint: 'Marcas geridas todo mês' },
  { id: 2, label: 'Segmentos atendidos', value: '8', hint: 'Saúde, fitness, food, imobiliário e mais' },
  { id: 3, label: 'Frequência de publicação', value: '5x', hint: 'Publicações por semana, por conta' },
  { id: 4, label: 'Prazo médio de entrega', value: '48h', hint: 'Da captação à aprovação final' },
]

/** Gráficos da seção Resultados. */
export const RESULT_CHARTS = [
  {
    id: 1,
    type: 'area',
    title: 'Aumento no faturamento mensal',
    caption: 'Case de cliente que estava prestes a fechar seu negócio',
    suffix: '%',
    labels: ['JAN/25', 'FEV/25', 'MAR/25', 'ABR/25', 'MAI/25'],
    data: [100, 128, 152, 176, 200],
    footnote: '+100% de aumento no faturamento em 4 meses',
  },
  {
    id: 2,
    type: 'bar',
    title: 'Demandas entregues por mês',
    caption: 'Posts, Reels e Stories aprovados',
    suffix: '',
    labels: ['Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
    data: [42, 55, 61, 74, 88, 96],
    footnote: 'Média de 96 entregas/mês na operação atual',
  },
]

/** Portfólio — Antes e Depois. Basta trocar `before` e `after`. */
export const PORTFOLIO_BEFORE_AFTER = [
  {
    id: 1,
    client: 'Patrick Sports',
    title: 'Patrick Sports — do caos à organização',
    description:
      'Feed reconstruído com identidade própria, marca padronizada em todas as capas e linha editorial de campanhas (Copa, datas comemorativas e pré-venda).',
    image: '/portfolio/antes-depois-patrick-sports.jpeg',
  },
  {
    id: 2,
    client: 'Grupo A Social',
    title: 'Grupo A Social — feed com identidade forte',
    description:
      'Padrão visual azul aplicado em todo o grid, produção de vídeo semanal e ativações promocionais que geraram participação real da audiência.',
    image: '/portfolio/antes-depois-grupo-a-social.jpeg',
  },
]

/** Portfólio — Resultados (gráfico ou imagem de desempenho). */
export const PORTFOLIO_RESULTS = [
  {
    id: 1,
    type: 'area',
    title: 'Engajamento por campanha',
    caption: 'Interações por ativação (datas comemorativas)',
    labels: ['Namorados', 'Copa', 'Sorteio', 'Pré-venda', 'Inverno'],
    data: [180, 340, 620, 480, 540],
    footnote: 'Pico no sorteio da Copa — 620 interações',
  },
  {
    id: 2,
    type: 'bar',
    title: 'Alcance orgânico',
    caption: 'Média mensal por conta gerida (mil)',
    suffix: 'k',
    labels: ['Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
    data: [8, 12, 15, 19, 24, 31],
    footnote: 'Crescimento de 3,8x no alcance médio',
  },
]

/** Portfólio — Galeria de criativos (frames reais das produções em vídeo). */
export const PORTFOLIO_CREATIVES = VIDEO_CASES.map((v, i) => ({
  id: i + 1,
  title: `${v.title} — ${v.client}`,
  image: `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`,
  href: `https://www.youtube.com/shorts/${v.videoId}`,
}))


export const BENEFITS = [
  {
    id: 1,
    number: '01',
    title: 'Você recupera seu tempo',
    description:
      'Chega de passar horas tentando criar post, pensar em legenda e lembrar de publicar. A Condé Tech assume essa responsabilidade inteira. Você foca no que realmente importa: atender bem e vender mais.',
  },
  {
    id: 2,
    number: '02',
    title: 'Conteúdo profissional sem custo de agência grande',
    description:
      'Sua empresa terá o mesmo nível de presença digital de grandes marcas — com um plano acessível, feito para a realidade do empresário local. Visual bonito, texto certo, na hora certa.',
  },
  {
    id: 3,
    number: '03',
    title: 'Presença constante sem depender de você',
    description:
      'Redes sociais exigem consistência. Uma semana sem postar afasta o algoritmo e o cliente. Com a Condé Tech, sua empresa aparece todos os dias — mesmo nos seus dias mais corridos.',
  },
  {
    id: 4,
    number: '04',
    title: 'Atendimento próximo de quem conhece a região',
    description:
      'Não somos uma agência de São Paulo que nunca pisou na sua cidade. Somos daqui. Conhecemos o mercado local, as datas regionais, o perfil do seu cliente. Isso faz toda a diferença.',
  },
]

export const STATS = [
  { value: 10, suffix: '+', label: 'Marcas em operação contínua' },
  { value: 8, suffix: '', label: 'Segmentos atendidos' },
  { value: 500, suffix: '+', label: 'Peças publicadas' },
  { value: 2, suffix: ' anos', label: 'de operação na região' },
]


export const TESTIMONIALS = [
  {
    id: 1,
    text: 'Antes eu ficava semanas sem postar nada porque não tinha tempo. Desde que contratei a Condé Tech, minha loja tem presença todo dia e já sinto a diferença no movimento. Vale muito o investimento.',
    name: 'Fernanda R.',
    role: 'Proprietária de salão de beleza',
    city: 'Bom Jesus do Itabapoana/RJ',
    initial: 'F',
  },
  {
    id: 2,
    text: 'Eu achei que gestão de redes era coisa de empresa grande. A Condé Tech me mostrou que não — e o melhor: é tudo personalizado pro meu negócio, não é post genérico. Recomendo demais.',
    name: 'Marcos T.',
    role: 'Dono de academia',
    city: 'Região do Noroeste Fluminense',
    initial: 'M',
  },
  {
    id: 3,
    text: 'O atendimento é muito próximo, parece que é uma pessoa da minha equipe cuidando das redes. Eles entendem meu negócio, tiram dúvidas rápido e entregam sempre no prazo. Estou muito satisfeita.',
    name: 'Patrícia M.',
    role: 'Clínica de estética',
    city: 'Bom Jesus do Itabapoana/RJ',
    initial: 'P',
  },
]

export const FAQS = [
  {
    id: 1,
    question: 'Quanto custa o serviço?',
    answer:
      'Os planos são personalizados de acordo com o tamanho do seu negócio, a quantidade de posts e as redes sociais que você quer trabalhar. Por isso não temos um preço fixo na tabela — queremos entender sua necessidade antes de apresentar uma proposta. Entre em contato pelo WhatsApp e te enviamos um orçamento sem compromisso.',
  },
  {
    id: 2,
    question: 'Funciona para o meu tipo de negócio?',
    answer:
      'Sim. Atendemos empresas dos mais variados segmentos: salões de beleza, academias, clínicas, lojas, restaurantes, escritórios, prestadores de serviço e muito mais. Se você tem um negócio e quer crescer nas redes, a Condé Tech tem uma solução para você.',
  },
  {
    id: 3,
    question: 'Preciso aparecer nas fotos e vídeos?',
    answer:
      'Não necessariamente. Trabalhamos com design, artes gráficas, banco de imagens e conteúdo estratégico que não depende de você aparecer toda hora. Mas se quiser aparecer, melhor ainda — conteúdo humanizado tende a gerar muito mais engajamento.',
  },
  {
    id: 4,
    question: 'Quanto tempo leva para ver resultados?',
    answer:
      'As redes sociais exigem consistência, e resultados sólidos geralmente aparecem a partir do segundo ou terceiro mês de trabalho contínuo. Mas desde o primeiro mês você já sentirá a diferença na organização, na frequência de publicações e na qualidade visual da sua marca.',
  },
  {
    id: 5,
    question: 'Posso cancelar quando quiser?',
    answer:
      'Sim. Não prendemos ninguém. Trabalhamos com contratos mensais justamente para que você tenha liberdade. Nossa aposta é no resultado — se estiver gerando valor, você vai querer continuar.',
  },
  {
    id: 6,
    question: 'Vocês atendem fora de Bom Jesus do Itabapoana?',
    answer:
      'Sim! Atendemos toda a região do Noroeste Fluminense e também empresas de outras cidades de forma 100% remota. O trabalho é digital — podemos atender você onde quer que esteja.',
  },
]
