/**
 * Macedo Acabamentos — Catálogo de Obras Reais
 *
 * Cada projeto utiliza as versões aprimoradas (*_better.png / WebP otimizado).
 * Fotografias do mesmo ambiente são agrupadas em um único projeto (`gallery`)
 * para evitar cartões redundantes.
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
    id: 'box-contemporaneo',
    title: 'Box Contemporâneo',
    category: 'Banheiros',
    categorySlug: 'banheiros',
    featured: false,
    imageBase: 'servico15',
    imageAlt:
      'Box de banheiro com grandes placas cinzas nas paredes, faixa vertical amadeirada, nicho embutido e piso claro marmorizado',
    summary:
      'Revestimento de box com placas amplas em tom cinza, faixa vertical amadeirada, nicho embutido e recortes precisos para registros.',
    detailNote:
      'Nicho embutido com bordas alinhadas às juntas das placas e transições limpas entre piso e paredes.',
    details:
      'Banheiro revestido em placas amplas nas paredes e no piso, destacando a faixa vertical amadeirada na área do chuveiro, a paginação alinhada das juntas e o nicho retangular embutido com recortes hidráulicos limpos.',
    services: ['Porcelanato', 'Azulejismo', 'Acabamento Fino'],
    highlights: [
      'Nicho embutido com alinhamento contínuo em relação às juntas da parede',
      'Composição de grandes placas cinzas com faixa vertical amadeirada',
      'Recortes precisos para registros hidráulicos e encontro entre piso e paredes',
    ],
  },
  {
    id: 'banheiro-contemporaneo',
    title: 'Banheiro Contemporâneo',
    category: 'Banheiros',
    categorySlug: 'banheiros',
    featured: false,
    imageBase: 'servico7',
    imageAlt:
      'Área de banho com grandes placas marmorizadas cinza, parede clara com faixa em estilo tijolo aparente e recortes junto à janela e ao ralo',
    gallery: [
      {
        base: 'servico7',
        alt: 'Vista ampla do banheiro com grandes placas marmorizadas cinza, faixa decorativa em tijolo e recorte junto à janela',
      },
      {
        base: 'servico8',
        alt: 'Detalhe da parte inferior da parede marmorizada cinza com recortes para pontos hidráulicos e encontro com o piso claro',
      },
    ],
    summary:
      'Combinação de placas amplas marmorizadas cinza, revestimento claro e faixa decorativa em tijolo aparente na área de banho.',
    detailNote:
      'Recortes alinhados junto à janela, saídas hidráulicas e encontro com o piso claro e ralo.',
    details:
      'Ambiente com paginação alinhada de grandes placas marmorizadas cinza, combinadas a revestimento claro, faixa decorativa em tijolo e recortes cuidadosos para acomodar conexões hidráulicas e esquadria.',
    services: ['Porcelanato', 'Azulejismo', 'Acabamento Fino'],
    highlights: [
      'Assentamento alinhado de grandes placas marmorizadas com juntas regulares',
      'Recortes limpos para conexões hidráulicas e contorno da janela',
      'Transição organizada entre os diferentes revestimentos das paredes e o piso',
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
    gallery: [
      {
        base: 'servico11',
        alt: 'Vista frontal do balcão revestido com peças texturizadas e parede principal em placas marmorizadas brancas',
      },
      {
        base: 'servico13',
        alt: 'Vista ampla do mesmo ambiente integrando o balcão revestido ao piso cinza em grandes placas e rodapés alinhados',
      },
    ],
    summary:
      'Combinação de revestimento texturizado no balcão, placas marmorizadas na parede principal e piso cinza com rodapés alinhados.',
    detailNote:
      'Encontros discretos entre formatos distintos na parede, no balcão, no piso e nos rodapés.',
    details:
      'Ambiente interno integrando placas retangulares brancas marmorizadas na parede principal, peças texturizadas na face do balcão, piso cinza de grandes dimensões e arremates limpos nas extremidades e rodapés.',
    services: ['Azulejismo', 'Porcelanato', 'Acabamento Fino'],
    highlights: [
      'Placas marmorizadas com alinhamento contínuo na parede principal',
      'Revestimento texturizado valorizando a frente e as quinas do balcão',
      'Integração limpa com piso cinza amplo e rodapés perimetrais',
    ],
  },
  {
    id: 'revestimento-sofisticado',
    title: 'Revestimento Sofisticado',
    category: 'Revestimentos Internos',
    categorySlug: 'revestimentos',
    featured: false,
    imageBase: 'servico6',
    imageAlt:
      'Ambiente interno com paredes revestidas em grandes placas brilhantes com veios suaves e recortes alinhados ao redor da janela',
    summary:
      'Assentamento de grandes placas brilhantes com veios suaves e paginação alinhada em paredes internas.',
    detailNote:
      'Continuidade visual das juntas nos cantos internos e recorte preciso ao redor da janela.',
    details:
      'Paredes internas revestidas com placas de grande formato e acabamento brilhante, evidenciando regularidade das juntas, alinhamento nos cantos e acabamento ao redor da esquadria.',
    services: ['Porcelanato', 'Azulejismo', 'Acabamento Fino'],
    highlights: [
      'Paginação alinhada de placas de grande formato com juntas finas e uniformes',
      'Continuidade das linhas de junta entre paredes adjacentes',
      'Recortes ajustados ao redor da esquadria da janela',
    ],
  },
  {
    id: 'marmore-elegante',
    title: 'Mármore Elegante',
    category: 'Revestimentos Internos',
    categorySlug: 'revestimentos',
    featured: false,
    imageBase: 'servico16',
    imageAlt:
      'Paredes internas revestidas em grandes placas brancas com veios cinza, recortes na janela e pontos elétricos',
    summary:
      'Revestimento de paredes em grandes placas brancas com veios acinzentados, juntas regulares e recortes limpos.',
    detailNote:
      'Acabamento ajustado ao contorno da janela, pontos elétricos e encontros junto ao teto.',
    details:
      'Ambiente revestido em toda a altura das paredes com placas amplas de visual marmorizado claro, mantendo distribuição regular das juntas e recortes cuidadosos em aberturas e pontos elétricos.',
    services: ['Porcelanato', 'Azulejismo', 'Acabamento Fino'],
    highlights: [
      'Alinhamento uniforme de placas amplas por toda a extensão das paredes',
      'Recortes precisos ao redor da janela e caixas de elétrica',
      'Encontros limpos nos cantos internos e junto à moldura superior',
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
