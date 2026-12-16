/**
 * Macedo Acabamentos — Catálogo de Obras Reais
 *
 * Cada imagem é utilizada uma única vez no site (sem repetições),
 * priorizando as versões aprimoradas (*_better.png / WebP otimizado).
 * Nota: `servico4` é utilizado exclusivamente no Banner Principal (Hero).
 */
window.MACEDO_PROJECTS = Object.freeze([
  {
    id: 'cozinha-gourmet',
    title: 'Cozinha Gourmet',
    category: 'Cozinhas',
    categorySlug: 'cozinhas',
    featured: true,
    imageBase: 'servico5',
    imageAlt:
      'Cozinha gourmet com ilha escura marmorizada, parede em relevo geométrico branco, churrasqueira embutida e piso claro alinhado',
    summary:
      'Execução de revestimentos e acabamentos em cozinha gourmet, integrando ilha, bancada em relevo geométrico e área da churrasqueira.',
    detailNote:
      'Destaque para o alinhamento das peças, recortes em tomadas e continuidade visual entre materiais.',
    details:
      'Ambiente completo com revestimento branco em relevo na parede da bancada, placas amplas na área da churrasqueira e ilha central, além de recortes limpos nos encontros entre superfícies.',
    services: ['Azulejismo', 'Acabamento Fino'],
    highlights: [
      'Revestimento branco em relevo valorizando a bancada principal',
      'Alinhamento uniforme entre piso amplo, ilha e torre da churrasqueira',
      'Recortes e arremates limpos em quinas e pontos elétricos',
    ],
  },
  {
    id: 'piscina-moderna',
    title: 'Piscina Moderna',
    category: 'Piscinas',
    categorySlug: 'piscinas',
    featured: false,
    imageBase: 'servico1',
    imageAlt:
      'Piscina residencial com revestimento cerâmico azul, bordas claras e piso externo em réguas amadeiradas',
    summary:
      'Revestimento cerâmico azul em piscina residencial com paginação regular e transições limpas para o deck externo.',
    detailNote:
      'Juntas consistentes em todo o interior e acabamento alinhado ao redor das bordas.',
    details:
      'Área de lazer com revestimento cerâmico azul no interior da piscina, bordas claras perimetrais e piso externo em réguas amadeiradas com encontros bem definidos.',
    services: ['Azulejismo', 'Acabamento Fino'],
    highlights: [
      'Paginação regular e juntas uniformes em todo o interior da piscina',
      'Bordas claras com acabamento limpo ao redor do perímetro',
      'Transição organizada entre o revestimento interno e o piso externo',
    ],
  },
  {
    id: 'churrasqueira-moderna',
    title: 'Churrasqueira Moderna',
    category: 'Áreas Gourmet',
    categorySlug: 'gourmet',
    featured: false,
    imageBase: 'servico2',
    imageAlt:
      'Área gourmet com balcão revestido em padrão chevron, churrasqueira em placas cinza e painel amadeirado',
    summary:
      'Paginação decorativa em padrão chevron na frente da ilha gourmet integrada ao revestimento da churrasqueira.',
    detailNote:
      'Encaixe preciso do desenho em espinha de peixe até o encontro com o tampo.',
    details:
      'Espaço gourmet com revestimento geométrico em padrão chevron na frente do balcão e placas maiores na estrutura da churrasqueira, com arremates limpos nas extremidades.',
    services: ['Azulejismo', 'Acabamento Fino'],
    highlights: [
      'Paginação decorativa em padrão chevron na frente da ilha',
      'Revestimento em placas maiores na torre da churrasqueira',
      'Encontros bem finalizados entre balcão, tampo e paredes',
    ],
  },
  {
    id: 'escada-elegante',
    title: 'Escada Elegante',
    category: 'Escadas',
    categorySlug: 'escadas',
    featured: false,
    imageBase: 'servico3',
    imageAlt:
      'Escada interna revestida em tom bege claro com faixas escuras contrastantes e rodapés acompanhando os degraus',
    summary:
      'Revestimento completo de escadaria com composição contrastante e rodapés recortados acompanhando cada degrau.',
    detailNote:
      'Recortes precisos junto às paredes laterais e alinhamento contínuo entre degraus e patamar.',
    details:
      'Escada interna com combinação de degraus em tom bege e faixas escuras contrastantes, além de rodapés recortados sob medida ao longo de toda a subida.',
    services: ['Acabamento Fino'],
    highlights: [
      'Composição contrastante entre piso bege e faixas escuras',
      'Rodapés recortados com precisão junto às paredes laterais',
      'Alinhamento contínuo entre degraus, espelhos e patamar',
    ],
  },
  {
    id: 'balcao-moderno',
    title: 'Balcão Moderno',
    category: 'Balcões e Salas',
    categorySlug: 'balcoes',
    featured: false,
    imageBase: 'servico11',
    imageAlt:
      'Balcão com revestimento texturizado em tom cinza, tampo escuro e parede principal com placas marmorizadas brancas',
    summary:
      'Combinação de revestimento texturizado no balcão e placas marmorizadas na parede principal, com rodapés e quinas alinhadas.',
    detailNote:
      'Encontros discretos entre formatos distintos na parede, no balcão e no piso.',
    details:
      'Ambiente interno integrando placas retangulares brancas marmorizadas na parede principal, peças texturizadas na face do balcão e arremates limpos nas extremidades.',
    services: ['Azulejismo', 'Porcelanato', 'Acabamento Fino'],
    highlights: [
      'Placas marmorizadas com alinhamento contínuo na parede principal',
      'Revestimento texturizado valorizando a frente e as quinas do balcão',
      'Acabamento discreto em rodapés e encontros com o tampo',
    ],
  },
  {
    id: 'revestimento-de-piscina',
    title: 'Piscina em Execução',
    category: 'Piscinas',
    categorySlug: 'piscinas',
    featured: false,
    imageBase: 'servico14',
    imageAlt:
      'Profissional executando o assentamento de revestimento cerâmico verde no interior de uma piscina com piso externo amadeirado',
    summary:
      'Registro técnico em obra durante o assentamento de revestimento cerâmico verde, evidenciando o alinhamento em cada fileira.',
    detailNote:
      'Cuidado na preparação das bordas e no encontro entre paredes internas, banco e piso externo.',
    details:
      'Fotografia da etapa de execução demonstrando o alinhamento das peças cerâmicas verdes nas paredes e no banco submerso da piscina antes da finalização.',
    services: ['Azulejismo', 'Acabamento Fino'],
    highlights: [
      'Assentamento alinhado nas paredes internas e no banco da piscina',
      'Preparação cuidadosa das bordas para encontro com o deck externo',
      'Execução organizada durante todas as etapas da obra',
    ],
  },
]);
