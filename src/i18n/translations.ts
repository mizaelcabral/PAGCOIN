import resourcePixUsdtTradeImg from '../assets/images/resource_pix_usdt_trade_1796775359711.jpg';

export type Locale = 'pt' | 'en' | 'es';

export interface TranslationContent {
  metaTitle: string;
  header: {
    home: string;
    about: string;
    blog: string;
    pages: string;
    contact: string;
    cta: string;
    pagesMenu: {
      markets: string;
      wallet: string;
      security: string;
      pricing: string;
      help: string;
    };
  };
  hero: {
    line1: string;
    line2: string;
    line3Prefix: string;
    line3Accent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  logos: {
    prefix: string;
    accent: string;
    items: [string, string, string, string, string, string];
  };
  wallet: {
    line1: string;
    line2Prefix: string;
    line2Accent: string;
    description: string;
    bullets: [string, string, string];
    cta: string;
    phoneTitle: string;
    allTime: string;
    depositBtn: string;
    withdrawBtn: string;
    assetsLabel: string;
    assets: {
      symbol: string;
      name: string;
      balance: string;
      change: string;
      spotPrice: string;
      tooltipValue: string;
    }[];
  };
  security: {
    line1Accent: string;
    line2: string;
    description: string;
    metrics: [
      { value: string; suffix: string; label: string },
      { value: string; suffix: string; label: string },
      { value: string; suffix: string; label: string },
      { value: string; suffix: string; label: string },
    ];
    phoneTitle: string;
    verifyTitle: string;
    verifyHint: string;
    verifySuccess: string;
    verifyMinError: string;
    verifyResent: string;
    enterCodeBtn: string;
    forgotPin: string;
  };
  bento: {
    line1Prefix: string;
    line1Accent: string;
    line2Accent: string;
    line2Suffix: string;
    primaryCta: string;
    secondaryCta: string;
    learnMore: string;
    phoneHeader: string;
    totalVolume: string;
    currentAssets: string;
    cards: {
      wide: { title: string; body: string };
      wallet: { title: string; body: string };
      split: { title: string; body: string };
      webhooks: { title: string; body: string };
      analytics: { title: string; body: string };
    };
  };
  limeBanner: {
    line1: string;
    line2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  walkthrough: {
    line1: string;
    line2Prefix: string;
    line2Accent: string;
    cta: string;
    phoneTitle: string;
    currentAssets: string;
    steps: [
      { title: string; description: string; screenLabel: string; screenHeadline: string },
      { title: string; description: string; screenLabel: string; screenHeadline: string },
      { title: string; description: string; screenLabel: string; screenHeadline: string },
    ];
  };
  integrations: {
    line1: string;
    line2: string;
    line3Accent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    phoneHeader: string;
    cardCtaPrefix: string;
    cards: {
      id: string;
      name: string;
      category: string;
      badge: string;
      description: string;
    }[];
  };
  testimonials: {
    line1: string;
    line2Prefix: string;
    line2Accent: string;
    description: string;
    cta: string;
    columns: [
      { id: string; title: string; quote: string; name: string; handle: string; avatarVariant: 'beard' | 'longHair' | 'glasses' | 'shortHair' | 'cap' | 'bob' }[],
      { id: string; title: string; quote: string; name: string; handle: string; avatarVariant: 'beard' | 'longHair' | 'glasses' | 'shortHair' | 'cap' | 'bob' }[],
      { id: string; title: string; quote: string; name: string; handle: string; avatarVariant: 'beard' | 'longHair' | 'glasses' | 'shortHair' | 'cap' | 'bob' }[],
    ];
  };
  resources: {
    titlePrefix: string;
    titleAccent: string;
    description: string;
    learnMore: string;
    browseAll: string;
    close: string;
    cta: string;
    articles: {
      id: string;
      category: string;
      date: string;
      title: string;
      image: string;
      imageAlt: string;
      readTime: string;
      summary: string;
      paragraphs: [string, string];
    }[];
  };
  downloadBanner: {
    line1Accent: string;
    line1Suffix: string;
    line2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  footer: {
    cardTitle: string;
    cardDescription: string;
    cardCta: string;
    mainPagesTitle: string;
    utilityPagesTitle: string;
    templatePagesTitle: string;
    investorsTitle: string;
    mainCol1: string[];
    mainCol2: string[];
    mainCol3: string[];
    utilityCol: string[];
    templateCol: string[];
    investorsCol: string[];
    copyrightPrefix: string;
    copyrightLink1: string;
    copyrightMid: string;
    copyrightLink2: string;
  };
  modals: {
    proposal: {
      titlePrefix: string;
      titleAccent: string;
      subtitle: string;
      segmentLabel: string;
      segments: string[];
      volumeLabel: string;
      volumes: string[];
      goalLabel: string;
      goals: string[];
      emailLabel: string;
      emailPlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      submitBtn: string;
      footnote: string;
      errorEmail: string;
      errorCompany: string;
      successTitle: string;
      successBody: string;
      newRequestBtn: string;
    };
    apiDocs: {
      titlePrefix: string;
      titleAccent: string;
      subtitle: string;
      copyBtn: string;
      copiedBtn: string;
      responseLabel: string;
      highlights: [string, string, string];
      proposalCta: string;
    };
    sections: {
      about: { title: string; accent: string; body: string; items: { heading: string; detail: string }[] };
      blog: { title: string; accent: string; body: string; items: { heading: string; detail: string }[] };
      markets: { title: string; accent: string; body: string; items: { heading: string; detail: string }[] };
      wallet: { title: string; accent: string; body: string; items: { heading: string; detail: string }[] };
      security: { title: string; accent: string; body: string; items: { heading: string; detail: string }[] };
      help: { title: string; accent: string; body: string; items: { heading: string; detail: string }[] };
      contact: {
        title: string;
        accent: string;
        body: string;
        emailLabel: string;
        emailPlaceholder: string;
        msgLabel: string;
        msgPlaceholder: string;
        submitBtn: string;
        sentText: string;
        errEmail: string;
        errMsg: string;
      };
      ctaBtn: string;
    };
  };
}

export const TRANSLATIONS: Record<Locale, TranslationContent> = {
  pt: {
    metaTitle: 'COINPAG — Infraestrutura PIX e USDT para Empresas',
    header: {
      home: 'Início',
      about: 'Empresa',
      blog: 'Blog',
      pages: 'Módulos',
      contact: 'Contato',
      cta: 'Quero integrar',
      pagesMenu: {
        markets: 'PIX e USDT',
        wallet: 'Carteiras KYC',
        security: 'Compliance',
        pricing: 'API e Sandbox',
        help: 'Canais e SAC',
      },
    },
    hero: {
      line1: 'Receba PIX e',
      line2: 'liquide USDT',
      line3Prefix: 'em ',
      line3Accent: 'segundos.',
      description:
        'Infraestrutura de pagamentos PIX e USDT para empresas com conversão instantânea, carteiras segregadas e API simples. Sem taxas abusivas, integre em minutos.',
      primaryCta: 'Quero integrar',
      secondaryCta: 'Ver API & Docs',
    },
    logos: {
      prefix: 'Infraestrutura preparada para ',
      accent: 'operações em escala',
      items: ['fintechs', 'saas', 'ecommerce', 'plataformas', 'importação', 'mobilidade'],
    },
    wallet: {
      line1: 'Carteiras USDT',
      line2Prefix: 'por ',
      line2Accent: 'unidade.',
      description:
        'Abra contas com KYC, papéis e saldos isolados por filial ou parceiro. Converta PIX em USDT e liquide no mesmo recorte.',
      bullets: [
        'Conversão BRL/USDT instantânea',
        'Saldos segregados com KYC',
        'Trilha de auditoria completa.',
      ],
      cta: 'Quero integrar',
      phoneTitle: 'Carteiras',
      allTime: 'em liquidação',
      depositBtn: 'Converter',
      withdrawBtn: 'Liquidar',
      assetsLabel: 'Unidades',
      assets: [
        {
          symbol: 'BTC',
          name: 'USDT · Leste',
          balance: '$12,480.00 USDT',
          change: '1.8s',
          spotPrice: '5,6362 BRL/USDT',
          tooltipValue: '$6,345',
        },
        {
          symbol: 'ETH',
          name: 'Hub Norte',
          balance: '$8,798.23 USDT',
          change: '99.2%',
          spotPrice: '5,6362 BRL/USDT',
          tooltipValue: '$3,412',
        },
        {
          symbol: 'LTC',
          name: 'Marca Atlas',
          balance: '$3,258.10 USDT',
          change: '63% split',
          spotPrice: '5,6362 BRL/USDT',
          tooltipValue: '$2,980',
        },
        {
          symbol: 'DAI',
          name: 'Rede Sul',
          balance: '$1,563.54 USDT',
          change: 'KYC OK',
          spotPrice: '1.00 USD',
          tooltipValue: '$1,520',
        },
        {
          symbol: 'SOL',
          name: 'Conta Matriz',
          balance: '$6,450.63 USDT',
          change: '24/7',
          spotPrice: '5,6362 BRL/USDT',
          tooltipValue: '$5,890',
        },
      ],
    },
    security: {
      line1Accent: 'Compliance',
      line2: 'e auditoria nativa',
      description:
        'Camada tecnológica com webhooks HMAC, idempotência por operação e conciliação única sem saldo duplicado.',
      metrics: [
        { value: '0', suffix: '.', label: 'Saldos duplicados' },
        { value: '1.8', suffix: 's', label: 'Liquidação PIX/USDT' },
        { value: '99.2', suffix: '%', label: 'Taxa de sucesso' },
        { value: '7', suffix: 'd', label: 'Go-live em sandbox' },
      ],
      phoneTitle: 'Verificação',
      verifyTitle: 'Assinatura segura',
      verifyHint: 'Código enviado ao dispositivo autorizado final 7512',
      verifySuccess: 'Operação validada com idempotência.',
      verifyMinError: 'Digite ao menos 4 dígitos para validar.',
      verifyResent: 'Novo código enviado para •••• 7512.',
      enterCodeBtn: 'Confirmar',
      forgotPin: 'Precisa de suporte técnico?',
    },
    bento: {
      line1Prefix: 'Módulos completos ',
      line1Accent: 'para',
      line2Accent: 'PIX, conversão',
      line2Suffix: ' e USDT.',
      primaryCta: 'Quero integrar',
      secondaryCta: 'Ver todos os módulos',
      learnMore: 'Ver detalhes',
      phoneHeader: 'Operação USDT',
      totalVolume: 'Volume PIX · hoje',
      currentAssets: 'Liquidações recentes',
      cards: {
        wide: {
          title: 'PIX e USDT na mesma API',
          body: 'Receba em PIX, converta BRL/USDT com taxa gravada no evento e liquide com idempotência.',
        },
        wallet: {
          title: 'Carteiras e contas KYC',
          body: 'Abra contas segregadas por filial ou parceiro com papéis, limites e saldos isolados.',
        },
        split: {
          title: 'Split e liquidação',
          body: 'Distribua percentuais e pisos em USDT entre contas e parceiros no mesmo pedido.',
        },
        webhooks: {
          title: 'Webhooks e conciliação',
          body: 'Eventos assinados com HMAC e retentativas fechando o extrato no mesmo ID.',
        },
        analytics: {
          title: 'Painel, filas e APIs',
          body: 'Acompanhe taxa de sucesso, filas e teste rotas de conversão no sandbox.',
        },
      },
    },
    limeBanner: {
      line1: 'Integre PIX e USDT',
      line2: 'na sua operação hoje.',
      description:
        'Sandbox completo, chaves por time e o primeiro fluxo de conversão BRL/USDT rodando em cerca de 7 dias.',
      primaryCta: 'Solicitar proposta',
      secondaryCta: 'Explorar sandbox',
    },
    walkthrough: {
      line1: 'Veja como é simples',
      line2Prefix: 'integrar a ',
      line2Accent: 'COINPAG API.',
      cta: 'Quero integrar',
      phoneTitle: 'Orquestração',
      currentAssets: 'Eventos recentes',
      steps: [
        {
          title: 'Ative chaves no sandbox',
          description:
            'Use o mesmo contrato de produção em testes com chaves por time, escopos e webhooks simulados.',
          screenLabel: 'Passo 01 · Sandbox',
          screenHeadline: 'POST /v1/payouts · 201 Created',
        },
        {
          title: 'Crie carteiras com KYC',
          description:
            'Separe saldos por unidade, filial ou parceiro com aprovação de compliance e trilha de auditoria.',
          screenLabel: 'Passo 02 · Carteiras KYC',
          screenHeadline: 'Saldos isolados por unidade',
        },
        {
          title: 'Receba PIX e liquide USDT',
          description:
            'Converta BRL/USDT com taxa registrada, execute split automático e concilie tudo no mesmo ID.',
          screenLabel: 'Passo 03 · Liquidação',
          screenHeadline: 'BRL/USDT liquidado em 1,8 s',
        },
      ],
    },
    integrations: {
      line1: 'Módulos integrados',
      line2: 'no mesmo contrato',
      line3Accent: 'para sua operação.',
      description:
        'Orquestração PIX, conversão BRL/USDT, split automático, webhooks assinados e carteiras segregadas com observabilidade em tempo real.',
      primaryCta: 'Quero integrar',
      secondaryCta: 'Ver API & Docs',
      phoneHeader: 'Módulos',
      cardCtaPrefix: 'Integrar ',
      cards: [
        {
          id: 'bitcoin',
          name: 'USDT',
          category: 'Liquidação cripto',
          badge: 'Ativo',
          description:
            'Liquidado, em trânsito e a última taxa BRL/USDT gravada no mesmo identificador único da operação.',
        },
        {
          id: 'ethereum',
          name: 'PIX Orquestração',
          category: 'Cobrança e payout',
          badge: '1.8s',
          description:
            'Roteamento inteligente com fallback pronto, estados canônicos e chave idempotente sem duplicidade.',
        },
        {
          id: 'solana',
          name: 'Conversão',
          category: 'Par BRL/USDT',
          badge: 'Instant',
          description:
            'Cada conversão registra origem fiduciária, destino USDT e progresso em tempo real no webhook.',
        },
        {
          id: 'litecoin',
          name: 'Split',
          category: 'Rateio por contrato',
          badge: 'Auto',
          description:
            'Distribua percentuais e pisos sobre o valor convertido entre unidades, operadores e plataforma.',
        },
        {
          id: 'cardano',
          name: 'Webhooks',
          category: 'Assinatura HMAC',
          badge: '200 OK',
          description:
            'Reprocessamento automático e alertas operacionais fechando a conciliação sem reabrir o pedido.',
        },
        {
          id: 'dai',
          name: 'Carteiras KYC',
          category: 'Saldos segregados',
          badge: 'Audit',
          description:
            'Unidades e parceiros com limites próprios, papéis de acesso e extratos independentes em USDT.',
        },
      ],
    },
    testimonials: {
      line1: 'Eles ligaram USDT.',
      line2Prefix: 'A infra ',
      line2Accent: 'acompanhou.',
      description:
        'Depoimentos de operações B2B que integram PIX, conversão e liquidação em USDT com previsibilidade.',
      cta: 'Solicitar proposta',
      columns: [
        [
          {
            id: 'ricardo-leme',
            title: '“Integração em menos de 1 dia”',
            quote:
              'Após a aprovação de compliance, a documentação completa nos permitiu ligar toda a operação em menos de 24 horas.',
            name: 'Ricardo Leme',
            handle: 'Software · Mobilidade',
            avatarVariant: 'beard',
          },
          {
            id: 'atlas-pay',
            title: '“Saldos claros por unidade”',
            quote:
              'Separamos filiais e parceiros com carteiras USDT isoladas e conciliação automática no mesmo identificador.',
            name: 'Lucas Andrade',
            handle: 'Fintech · Pagamentos',
            avatarVariant: 'shortHair',
          },
          {
            id: 'global-cargo',
            title: '“Liquidação sem fricção”',
            quote:
              'Nosso time financeiro passou a acompanhar cada conversão BRL/USDT com taxa gravada direto no extrato.',
            name: 'Marcos Silva',
            handle: 'Importação · B2B',
            avatarVariant: 'glasses',
          },
        ],
        [
          {
            id: 'jrx-saas',
            title: '“Muito mais transparência”',
            quote:
              'Hubs e aplicativos passaram a compartilhar a mesma orquestração, com permissão e volumes segregados por negócio.',
            name: 'Equipe JRX',
            handle: 'SaaS · Assinaturas',
            avatarVariant: 'longHair',
          },
          {
            id: 'emitfy',
            title: '“Zero fricções na conversão”',
            quote:
              'Menos suporte, menos objeções e mais previsibilidade na liquidação em USDT. Infraestrutura imbatível para nós.',
            name: 'Time Emitfy',
            handle: 'SaaS · Operações',
            avatarVariant: 'cap',
          },
          {
            id: 'payhub-br',
            title: '“Split exato no mesmo pedido”',
            quote:
              'Automatizamos o rateio entre plataforma e sellers sem reabrir planilhas nem conciliar manualmente.',
            name: 'Clara Nunes',
            handle: 'Plataformas · Split',
            avatarVariant: 'bob',
          },
        ],
        [
          {
            id: 'sinatelecom',
            title: '“+15% na nossa conversão”',
            quote:
              'Liquidação em USDT muito mais prática e automatizada. Sem falhas em transações e com retentativas automáticas.',
            name: 'SinaTelecom',
            handle: 'Telecom · Escala',
            avatarVariant: 'shortHair',
          },
          {
            id: 'veloce-mob',
            title: '“Webhooks confiáveis 24/7”',
            quote:
              'Eventos HMAC com fila observável garantiram conciliação instantânea entre nosso ERP e o painel de liquidação.',
            name: 'Fernanda Costa',
            handle: 'Mobilidade · API',
            avatarVariant: 'bob',
          },
          {
            id: 'norte-ecom',
            title: '“Sandbox igual à produção”',
            quote:
              'Em 7 dias validamos todas as rotas de PIX e payout USDT com chaves isoladas e suporte direto de engenharia.',
            name: 'Daniel Park',
            handle: 'E-commerce · B2B',
            avatarVariant: 'beard',
          },
        ],
      ],
    },
    resources: {
      titlePrefix: 'Guias e ',
      titleAccent: 'recursos.',
      description:
        'Materiais técnicos e operacionais sobre PIX, conversão BRL/USDT, split e conciliação para equipes B2B.',
      learnMore: 'Ler artigo',
      browseAll: 'Ver documentação',
      close: 'Fechar',
      cta: 'Solicitar proposta',
      articles: [
        {
          id: 'trade-btc-phone',
          category: 'APIs',
          date: '2026',
          title: 'Como integrar PIX e liquidação USDT em 7 dias',
          image: resourcePixUsdtTradeImg,
          imageAlt:
            'Blocos isométricos com cartões de liquidação e conversão em tempo real na plataforma COINPAG',
          readTime: '4 min de leitura',
          summary:
            'Veja como estruturar sandbox, chaves por time, cobrança PIX e conversão BRL/USDT usando o mesmo contrato.',
          paragraphs: [
            'Operações B2B que recebem em reais e liquidam em USDT precisam de uma única camada previsível. Com a API COINPAG, cada cobrança PIX gera um evento idempotente que registra a taxa de conversão e dispara a liquidação sem retrabalho.',
            'No ambiente sandbox você valida payloads, estados canônicos (Solicitada, Em conversão, Liquidada) e assinatura HMAC antes de virar a chave para produção.',
          ],
        },
        {
          id: 'secure-crypto-wallet-2024',
          category: 'Compliance',
          date: '2026',
          title: 'Carteiras segregadas com KYC e conciliação por ID',
          image: '/assets/resource-secure-wallet.png',
          imageAlt:
            'Cadeado isométrico simbolizando compliance estruturado, auditoria e proteção de saldos USDT',
          readTime: '6 min de leitura',
          summary:
            'Como separar saldos por filial, aplicar regras de split e manter trilha de auditoria completa na tesouraria.',
          paragraphs: [
            'Plataformas multi-unidades e software houses não podem misturar saldos de clientes diferentes. Carteiras segregadas com KYC garantem que cada operação mantenha limites, papéis e extratos independentes.',
            'Com webhooks assinados e conciliação no mesmo ID, engenharia e financeiro enxergam exatamente o mesmo estado da operação em tempo real.',
          ],
        },
      ],
    },
    downloadBanner: {
      line1Accent: 'Leve ',
      line1Suffix: 'sua operação',
      line2: 'PIX e USDT a outro nível.',
      description:
        'Fale com um especialista e tenha acesso a uma infraestrutura preparada para acompanhar o crescimento da sua operação.',
      primaryCta: 'Solicitar proposta',
      secondaryCta: 'Ver API & Sandbox',
    },
    footer: {
      cardTitle: 'Comece a integrar hoje.',
      cardDescription:
        'Ative PIX, conversão BRL/USDT, split e webhooks em sandbox com acompanhamento técnico.',
      cardCta: 'Solicitar proposta',
      mainPagesTitle: 'Módulos',
      utilityPagesTitle: 'Produto',
      templatePagesTitle: 'Empresa & Legal',
      investorsTitle: 'Investidores',
      mainCol1: ['Carteiras KYC', 'Liquidação USDT', 'Conversão BRL/USDT', 'Orquestração PIX', 'Split e liquidação', 'Webhooks HMAC'],
      mainCol2: ['Painel operacional', 'APIs e Sandbox', 'Importação B2B', 'Fintechs', 'SaaS & Plataformas'],
      mainCol3: ['E-commerce', 'Mobilidade', 'Solicitar proposta'],
      utilityCol: ['Visão geral', 'Documentação API', 'Eventos Webhook', 'Ambiente Sandbox'],
      templateCol: ['Início', 'Verticais B2B', 'Compliance', 'Termos de uso', 'Privacidade', 'Política de cookies'],
      investorsCol: ['Pitch Deck', 'Mercado TAM/SAM/SOM', 'Modelo & Unit Economics', 'Rodada & Data Room'],
      copyrightPrefix: 'Copyright © COINPAG B2B | Infraestrutura tecnológica ',
      copyrightLink1: 'PIX & USDT',
      copyrightMid: ' · ',
      copyrightLink2: 'Status da API',
    },
    modals: {
      proposal: {
        titlePrefix: 'Solicite uma ',
        titleAccent: 'proposta.',
        subtitle:
          'Sua operação está próxima de um novo nível. Preencha os dados para receber condições comerciais.',
        segmentLabel: 'Qual é o seu segmento?',
        segments: [
          'SaaS',
          'Eletrônicos',
          'Marketplace',
          'Fintech',
          'Eventos/ingressos',
          'Telecom',
          'Educação',
          'Importação',
          'Remessas internacionais',
          'Outro',
        ],
        volumeLabel: 'Qual o volume mensal aproximado?',
        volumes: ['Até R$ 100K', 'R$ 100K – R$ 500K', 'R$ 500K – R$ 1M', 'R$ 1M – R$ 5M', 'R$ 5M+'],
        goalLabel: 'O que você busca?',
        goals: [
          'Infraestrutura de pagamentos',
          'Conciliação e liquidação',
          'APIs / integração',
          'Parceria',
          'Outro',
        ],
        companyLabel: 'Empresa / CNPJ',
        companyPlaceholder: 'Sua empresa Ltda',
        emailLabel: 'E-mail corporativo',
        emailPlaceholder: 'voce@empresa.com.br',
        submitBtn: 'Solicitar proposta',
        footnote: 'Condições sujeitas à análise comercial e cadastral. Valores em reais (BRL).',
        errorCompany: 'Informe o nome da empresa.',
        errorEmail: 'Informe um e-mail corporativo válido.',
        successTitle: 'Proposta solicitada com sucesso',
        successBody:
          'Nosso time comercial analisará seu perfil operacional e enviará o acesso ao sandbox e condições em até 1 dia útil.',
        newRequestBtn: 'Enviar outra solicitação',
      },
      apiDocs: {
        titlePrefix: 'APIs REST e ',
        titleAccent: 'Sandbox.',
        subtitle:
          'O mesmo contrato para converter BRL e liquidar USDT em ambiente de teste e produção.',
        copyBtn: 'Copiar',
        copiedBtn: 'Copiado',
        responseLabel: 'Resposta · 201 Created',
        highlights: [
          'Chave idempotente por operação (sem saldo duplicado)',
          'Webhooks assinados com HMAC e retentativa automática',
          'Primeiro fluxo de conversão ativo em ~7 dias',
        ],
        proposalCta: 'Solicitar credenciais de sandbox',
      },
      sections: {
        about: {
          title: 'Infraestrutura tecnológica',
          accent: 'PIX & USDT.',
          body: 'Tudo o que sua operação B2B precisa para receber via PIX, converter e liquidar em USDT com compliance estruturado e trilha de auditoria.',
          items: [
            {
              heading: 'Flexibilidade total',
              detail: 'Ative liquidação em USDT, carteiras segregadas e conversão entre saldos conforme a necessidade.',
            },
            {
              heading: 'Velocidade para iniciar',
              detail: 'Sandbox completo, chaves por time e o primeiro fluxo de conversão em cerca de 7 dias.',
            },
          ],
        },
        blog: {
          title: 'Guias técnicos e',
          accent: 'conteúdo.',
          body: 'Artigos práticos sobre arquitetura de pagamentos PIX + USDT, idempotência, split e conciliação.',
          items: [
            {
              heading: 'Orquestração PIX com liquidação USDT',
              detail: 'Como manter estados canônicos e latência média de 1,8 s na liquidação cripto.',
            },
            {
              heading: 'Conciliação única no mesmo ID',
              detail: 'Unificando eventos de webhook, conversão e extrato para o time financeiro.',
            },
          ],
        },
        markets: {
          title: 'Módulos PIX e',
          accent: 'liquidação USDT.',
          body: 'Mesmo contrato operacional para receber em BRL, converter com taxa gravada e distribuir via split.',
          items: [
            {
              heading: 'Conversão BRL/USDT & Split',
              detail: 'Rateio automático com percentuais e pisos entre filiais, parceiros e conta plataforma.',
            },
            {
              heading: 'Painel & Observabilidade',
              detail: 'Acompanhe volume PIX, taxa de sucesso de 99,2%, filas de webhook e exportações.',
            },
          ],
        },
        wallet: {
          title: 'Carteiras e',
          accent: 'contas KYC.',
          body: 'Unidades e parceiros com carteiras USDT segregadas, papéis de acesso e trilha de auditoria.',
          items: [
            {
              heading: 'Saldos isolados por marca',
              detail: 'Saldos não se misturam entre operações; cada unidade acompanha seu disponível em tempo real.',
            },
            {
              heading: 'Onboarding com compliance',
              detail: 'Aprovação cadastral estruturada com estados e filtros claros no painel.',
            },
          ],
        },
        security: {
          title: 'Compliance e',
          accent: 'auditoria.',
          body: 'Camada tecnológica com assinatura HMAC, idempotência e monitoramento contínuo. Não somos instituição financeira.',
          items: [
            {
              heading: 'Idempotência garantida',
              detail: 'Chaves únicas por requisição evitam cobranças ou liquidações duplicadas.',
            },
            {
              heading: 'Trilha de auditoria completa',
              detail: 'Registro ponta a ponta do PIX recebido, taxa aplicada e hash/ID de liquidação.',
            },
          ],
        },
        help: {
          title: 'Canais de',
          accent: 'atendimento.',
          body: 'Suporte comercial e técnico dedicado para integrações B2B, sandbox e acompanhamento operacional.',
          items: [
            {
              heading: 'Comercial & Parcerias',
              detail: 'Análise de volume, precificação sob medida e onboarding white label.',
            },
            {
              heading: 'Suporte de Engenharia',
              detail: 'Apoio direto na integração de APIs REST, webhooks HMAC e testes em sandbox.',
            },
          ],
        },
        contact: {
          title: 'Fale com um',
          accent: 'especialista.',
          body: 'Dúvidas sobre infraestrutura PIX + USDT, APIs ou parceria comercial? Envie uma mensagem.',
          emailLabel: 'E-mail corporativo',
          emailPlaceholder: 'voce@empresa.com.br',
          msgLabel: 'Mensagem',
          msgPlaceholder: 'Conte brevemente sobre sua operação...',
          submitBtn: 'Enviar mensagem',
          sentText: 'Mensagem recebida. Nosso time retornará em até 1 dia útil.',
          errEmail: 'Informe um e-mail válido.',
          errMsg: 'Escreva uma breve mensagem.',
        },
        ctaBtn: 'Solicitar proposta',
      },
    },
  },

  en: {
    metaTitle: 'COINPAG — Enterprise PIX & USDT Infrastructure',
    header: {
      home: 'Home',
      about: 'About',
      blog: 'Blog',
      pages: 'Modules',
      contact: 'Contact',
      cta: 'Get proposal',
      pagesMenu: {
        markets: 'PIX & USDT',
        wallet: 'KYC Wallets',
        security: 'Compliance',
        pricing: 'API & Sandbox',
        help: 'Support',
      },
    },
    hero: {
      line1: 'Accept PIX &',
      line2: 'settle USDT',
      line3Prefix: 'in ',
      line3Accent: 'seconds.',
      description:
        'Enterprise PIX and USDT payment infrastructure with instant BRL conversion, segregated wallets, and one clean API. No abusive fees, integrate in minutes.',
      primaryCta: 'Get proposal',
      secondaryCta: 'API & Docs',
    },
    logos: {
      prefix: 'Payment infrastructure built for ',
      accent: 'scaling teams',
      items: ['fintechs', 'saas', 'ecommerce', 'platforms', 'imports', 'mobility'],
    },
    wallet: {
      line1: 'USDT wallets',
      line2Prefix: 'built ',
      line2Accent: 'to scale.',
      description:
        'Open KYC accounts with roles and isolated balances per unit or partner. Convert PIX to USDT and settle in one view.',
      bullets: [
        'Instant BRL/USDT conversion',
        'Segregated KYC unit wallets',
        'Complete audit trail logs.',
      ],
      cta: 'Get proposal',
      phoneTitle: 'Wallets',
      allTime: 'settled today',
      depositBtn: 'Convert',
      withdrawBtn: 'Settle',
      assetsLabel: 'Units',
      assets: [
        {
          symbol: 'BTC',
          name: 'USDT · East',
          balance: '$12,480.00 USDT',
          change: '1.8s',
          spotPrice: '5.6362 BRL/USDT',
          tooltipValue: '$6,345',
        },
        {
          symbol: 'ETH',
          name: 'North Hub',
          balance: '$8,798.23 USDT',
          change: '99.2%',
          spotPrice: '5.6362 BRL/USDT',
          tooltipValue: '$3,412',
        },
        {
          symbol: 'LTC',
          name: 'Atlas Brand',
          balance: '$3,258.10 USDT',
          change: '63% split',
          spotPrice: '5.6362 BRL/USDT',
          tooltipValue: '$2,980',
        },
        {
          symbol: 'DAI',
          name: 'South Grid',
          balance: '$1,563.54 USDT',
          change: 'KYC OK',
          spotPrice: '1.00 USD',
          tooltipValue: '$1,520',
        },
        {
          symbol: 'SOL',
          name: 'HQ Account',
          balance: '$6,450.63 USDT',
          change: '24/7',
          spotPrice: '5.6362 BRL/USDT',
          tooltipValue: '$5,890',
        },
      ],
    },
    security: {
      line1Accent: 'Compliance',
      line2: 'built by design',
      description:
        'Technology layer with HMAC webhooks, operation idempotency, and unified reconciliation without duplicate balances.',
      metrics: [
        { value: '0', suffix: '.', label: 'Duplicate balances' },
        { value: '1.8', suffix: 's', label: 'PIX/USDT settlement' },
        { value: '99.2', suffix: '%', label: 'Success rate' },
        { value: '7', suffix: 'd', label: 'Sandbox to live' },
      ],
      phoneTitle: 'Verification',
      verifyTitle: 'Secure signature',
      verifyHint: 'Code sent to authorized device ending with 7512',
      verifySuccess: 'Operation verified with idempotency.',
      verifyMinError: 'Enter at least 4 digits to verify.',
      verifyResent: 'New code resent to •••• 7512.',
      enterCodeBtn: 'Verify code',
      forgotPin: 'Need engineering support?',
    },
    bento: {
      line1Prefix: 'Full modules to ',
      line1Accent: 'collect,',
      line2Accent: 'convert & settle',
      line2Suffix: ' USDT.',
      primaryCta: 'Get proposal',
      secondaryCta: 'Browse all modules',
      learnMore: 'Learn more',
      phoneHeader: 'USDT Operations',
      totalVolume: 'PIX volume · today',
      currentAssets: 'Recent settlements',
      cards: {
        wide: {
          title: 'PIX & USDT in one API',
          body: 'Collect via PIX, convert BRL/USDT with locked event rates, and settle with full idempotency.',
        },
        wallet: {
          title: 'KYC accounts & wallets',
          body: 'Open segregated accounts per branch or partner with roles, limits, and isolated balances.',
        },
        split: {
          title: 'Split & settlement',
          body: 'Distribute USDT percentages and floors across units, operators, and platform accounts.',
        },
        webhooks: {
          title: 'Webhooks & reconciliation',
          body: 'HMAC-signed events with automatic retries closing ledger reconciliation on one ID.',
        },
        analytics: {
          title: 'Dashboard, queues & APIs',
          body: 'Monitor success rates, queues, and test conversion routes in sandbox before going live.',
        },
      },
    },
    limeBanner: {
      line1: 'Launch PIX & USDT',
      line2: 'in your stack today.',
      description:
        'Full sandbox, team-scoped keys, and your first BRL/USDT conversion flow live in around 7 days.',
      primaryCta: 'Request proposal',
      secondaryCta: 'Explore sandbox',
    },
    walkthrough: {
      line1: 'Watch how easy it is',
      line2Prefix: 'to integrate ',
      line2Accent: 'COINPAG.',
      cta: 'Get proposal',
      phoneTitle: 'Orchestration',
      currentAssets: 'Recent events',
      steps: [
        {
          title: 'Configure sandbox keys',
          description:
            'Use the exact production contract in testing with team keys, scopes, and simulated webhooks.',
          screenLabel: 'Step 01 · Sandbox',
          screenHeadline: 'POST /v1/payouts · 201 Created',
        },
        {
          title: 'Activate KYC wallets',
          description:
            'Isolate balances per unit, branch, or partner with structured compliance and audit trails.',
          screenLabel: 'Step 02 · KYC Wallets',
          screenHeadline: 'Isolated balances per unit',
        },
        {
          title: 'Collect PIX & settle USDT',
          description:
            'Convert BRL/USDT with recorded FX rates, run automated splits, and reconcile on one ID.',
          screenLabel: 'Step 03 · Settlement',
          screenHeadline: 'BRL/USDT settled in 1.8 s',
        },
      ],
    },
    integrations: {
      line1: 'Natively integrated',
      line2: 'modules built for',
      line3Accent: 'PIX & USDT scale.',
      description:
        'PIX orchestration, BRL/USDT conversion, automatic split, signed webhooks, and segregated wallets with real-time observability in one contract.',
      primaryCta: 'Get proposal',
      secondaryCta: 'API & Docs',
      phoneHeader: 'Modules',
      cardCtaPrefix: 'Integrate ',
      cards: [
        {
          id: 'bitcoin',
          name: 'USDT',
          category: 'Crypto settlement',
          badge: 'Live',
          description:
            'Settled, in-transit, and the latest BRL/USDT rate tracked under one unique operation ID.',
        },
        {
          id: 'ethereum',
          name: 'PIX Routing',
          category: 'Pay-in & payout',
          badge: '1.8s',
          description:
            'Smart routing with ready fallback, canonical states, and idempotent keys with zero duplicates.',
        },
        {
          id: 'solana',
          name: 'Conversion',
          category: 'BRL/USDT pair',
          badge: 'Instant',
          description:
            'Every conversion records fiat origin, USDT destination, and real-time webhook progress.',
        },
        {
          id: 'litecoin',
          name: 'Split',
          category: 'Contract rules',
          badge: 'Auto',
          description:
            'Distribute percentages and floors on converted value across units, operators, and platform.',
        },
        {
          id: 'cardano',
          name: 'Webhooks',
          category: 'HMAC signed',
          badge: '200 OK',
          description:
            'Automatic retries and operational alerts closing reconciliation without reopening orders.',
        },
        {
          id: 'dai',
          name: 'KYC Wallets',
          category: 'Isolated ledger',
          badge: 'Audit',
          description:
            'Units and partners operate with custom limits, role controls, and separate USDT statements.',
        },
      ],
    },
    testimonials: {
      line1: 'They enabled USDT.',
      line2Prefix: 'Our infra ',
      line2Accent: 'scaled.',
      description:
        'Testimonials from B2B teams running PIX pay-ins, BRL conversion, and USDT settlement at scale.',
      cta: 'Request proposal',
      columns: [
        [
          {
            id: 'ricardo-leme',
            title: '“Integrated in under 1 day”',
            quote:
              'After compliance approval, the clear API documentation let our engineers ship the full flow in under 24 hours.',
            name: 'Ricardo Leme',
            handle: 'Software · Mobility',
            avatarVariant: 'beard',
          },
          {
            id: 'atlas-pay',
            title: '“Clear balances per unit”',
            quote:
              'We separated branches and partners into isolated USDT wallets with automatic reconciliation on one ID.',
            name: 'Lucas Andrade',
            handle: 'Fintech · Payments',
            avatarVariant: 'shortHair',
          },
          {
            id: 'global-cargo',
            title: '“Frictionless settlement”',
            quote:
              'Our finance desk now tracks every BRL/USDT conversion with locked event rates straight in the ledger.',
            name: 'Marcos Silva',
            handle: 'Imports · B2B',
            avatarVariant: 'glasses',
          },
        ],
        [
          {
            id: 'jrx-saas',
            title: '“Far more transparency”',
            quote:
              'Hubs and apps now share one orchestration layer with segregated permissions and volumes per business unit.',
            name: 'JRX Team',
            handle: 'SaaS · Subscriptions',
            avatarVariant: 'longHair',
          },
          {
            id: 'emitfy',
            title: '“Zero conversion friction”',
            quote:
              'Fewer support tickets, fewer objections, and predictable USDT settlement. Unmatched infrastructure for us.',
            name: 'Emitfy Team',
            handle: 'SaaS · Operations',
            avatarVariant: 'cap',
          },
          {
            id: 'payhub-br',
            title: '“Exact split on every order”',
            quote:
              'We automated platform take-rates and seller payouts without touching spreadsheets or manual checks.',
            name: 'Clara Nunes',
            handle: 'Platforms · Split',
            avatarVariant: 'bob',
          },
        ],
        [
          {
            id: 'sinatelecom',
            title: '“+15% higher conversion”',
            quote:
              'Automated USDT settlement with zero dropped transactions and smart retries boosted our conversion by 15%.',
            name: 'SinaTelecom',
            handle: 'Telecom · Scale',
            avatarVariant: 'shortHair',
          },
          {
            id: 'veloce-mob',
            title: '“Reliable 24/7 webhooks”',
            quote:
              'HMAC-signed events with observable queues keep our ERP synced in real time with every settlement.',
            name: 'Fernanda Costa',
            handle: 'Mobility · API',
            avatarVariant: 'bob',
          },
          {
            id: 'norte-ecom',
            title: '“Production-grade sandbox”',
            quote:
              'In 7 days we validated all PIX and USDT payout routes using isolated keys and direct engineering support.',
            name: 'Daniel Park',
            handle: 'E-commerce · B2B',
            avatarVariant: 'beard',
          },
        ],
      ],
    },
    resources: {
      titlePrefix: 'Latest ',
      titleAccent: 'resources.',
      description:
        'Technical and operational guides on PIX pay-ins, BRL/USDT conversion, splits, and B2B reconciliation.',
      learnMore: 'Learn more',
      browseAll: 'View documentation',
      close: 'Close',
      cta: 'Request proposal',
      articles: [
        {
          id: 'trade-btc-phone',
          category: 'APIs',
          date: '2026',
          title: 'How to integrate PIX and USDT settlement in 7 days',
          image: resourcePixUsdtTradeImg,
          imageAlt:
            'Isometric blocks showing real-time settlement and conversion cards on the COINPAG platform',
          readTime: '4 min read',
          summary:
            'Learn how to configure sandbox keys, PIX pay-ins, and BRL/USDT conversion under one predictable contract.',
          paragraphs: [
            'B2B operations collecting BRL via PIX and settling in USDT need a single predictable contract. With the COINPAG API, every PIX pay-in creates an idempotent event that locks the FX rate and triggers settlement automatically.',
            'Inside the sandbox environment you can test payloads, canonical states (Requested, Converting, Settled), and HMAC signatures before switching to production.',
          ],
        },
        {
          id: 'secure-crypto-wallet-2024',
          category: 'Compliance',
          date: '2026',
          title: 'Segregated KYC wallets and single-ID reconciliation',
          image: '/assets/resource-secure-wallet.png',
          imageAlt:
            'Isometric padlock symbolizing structured compliance, audit trail, and USDT balance protection',
          readTime: '6 min read',
          summary:
            'How to isolate balances per unit, apply automated split rules, and keep an end-to-end treasury audit trail.',
          paragraphs: [
            'Multi-unit platforms and software houses cannot commingle client funds. Segregated KYC wallets ensure every business unit retains independent limits, role permissions, and ledger statements.',
            'With signed webhooks and single-ID reconciliation, engineering and finance teams inspect the exact same state in real time.',
          ],
        },
      ],
    },
    downloadBanner: {
      line1Accent: 'Scale ',
      line1Suffix: 'your PIX &',
      line2: 'USDT operation today.',
      description:
        'Talk to a specialist and access payment infrastructure built to scale alongside your business.',
      primaryCta: 'Request proposal',
      secondaryCta: 'View API sandbox',
    },
    footer: {
      cardTitle: 'Start integrating today.',
      cardDescription:
        'Enable PIX, BRL/USDT conversion, splits, and webhooks in sandbox with engineering support.',
      cardCta: 'Request proposal',
      mainPagesTitle: 'Modules',
      utilityPagesTitle: 'Product',
      templatePagesTitle: 'Company & Legal',
      investorsTitle: 'Investors',
      mainCol1: ['KYC Wallets', 'USDT Settlement', 'BRL/USDT FX', 'PIX Routing', 'Split & Payouts', 'HMAC Webhooks'],
      mainCol2: ['Live Dashboard', 'APIs & Sandbox', 'B2B Imports', 'Fintechs', 'SaaS & Platforms'],
      mainCol3: ['E-commerce', 'Mobility', 'Request proposal'],
      utilityCol: ['Product Overview', 'API Docs', 'Webhook Events', 'Sandbox Access'],
      templateCol: ['Home', 'B2B Verticals', 'Compliance', 'Terms of Use', 'Privacy Policy', 'Cookie Policy'],
      investorsCol: ['Pitch Deck', 'Market TAM/SAM/SOM', 'Business Model', 'Round & Data Room'],
      copyrightPrefix: 'Copyright © COINPAG B2B | Technology infrastructure ',
      copyrightLink1: 'PIX & USDT',
      copyrightMid: ' · ',
      copyrightLink2: 'API Status',
    },
    modals: {
      proposal: {
        titlePrefix: 'Request a ',
        titleAccent: 'proposal.',
        subtitle:
          'Your operation is one step away from the next level. Share your profile for tailored commercial terms.',
        segmentLabel: 'What is your industry?',
        segments: [
          'SaaS',
          'Electronics',
          'Marketplace',
          'Fintech',
          'Events / Ticketing',
          'Telecom',
          'Education',
          'Imports',
          'Cross-border Remittance',
          'Other',
        ],
        volumeLabel: 'Estimated monthly volume?',
        volumes: ['Up to R$ 100K', 'R$ 100K – R$ 500K', 'R$ 500K – R$ 1M', 'R$ 1M – R$ 5M', 'R$ 5M+'],
        goalLabel: 'What are you looking for?',
        goals: [
          'Payment infrastructure',
          'Reconciliation & settlement',
          'APIs / integration',
          'Partnership',
          'Other',
        ],
        companyLabel: 'Company name',
        companyPlaceholder: 'Acme Tech Inc.',
        emailLabel: 'Work email',
        emailPlaceholder: 'you@company.com',
        submitBtn: 'Request proposal',
        footnote: 'Terms subject to commercial and compliance review. Volumes in BRL.',
        errorCompany: 'Please enter your company name.',
        errorEmail: 'Please enter a valid work email.',
        successTitle: 'Proposal request received',
        successBody:
          'Our commercial team will review your operation and send sandbox credentials plus terms within 1 business day.',
        newRequestBtn: 'Submit another request',
      },
      apiDocs: {
        titlePrefix: 'REST APIs & ',
        titleAccent: 'Sandbox.',
        subtitle:
          'One identical contract to convert BRL and settle USDT across sandbox and production.',
        copyBtn: 'Copy',
        copiedBtn: 'Copied',
        responseLabel: 'Response · 201 Created',
        highlights: [
          'Idempotency key per operation (zero duplicate balances)',
          'HMAC-signed webhooks with automatic queue retries',
          'First live conversion flow ready in ~7 days',
        ],
        proposalCta: 'Request sandbox credentials',
      },
      sections: {
        about: {
          title: 'Payment technology',
          accent: 'PIX & USDT.',
          body: 'Everything your B2B operation needs to accept PIX, convert, and settle in USDT with structured compliance and audit trails.',
          items: [
            {
              heading: 'Total flexibility',
              detail: 'Activate USDT settlement, segregated wallets, and balance conversion tailored to your workflow.',
            },
            {
              heading: 'Fast onboarding',
              detail: 'Full sandbox, team keys, and your first live conversion flow in about 7 days.',
            },
          ],
        },
        blog: {
          title: 'Technical guides &',
          accent: 'insights.',
          body: 'Practical articles on PIX + USDT architecture, idempotency, splits, and treasury reconciliation.',
          items: [
            {
              heading: 'PIX orchestration with USDT settlement',
              detail: 'Keeping canonical states and 1.8 s average latency across crypto settlement flows.',
            },
            {
              heading: 'Single-ID reconciliation',
              detail: 'Unifying webhook events, FX conversions, and ledger statements for finance teams.',
            },
          ],
        },
        markets: {
          title: 'PIX & USDT',
          accent: 'modules.',
          body: 'One operational contract to collect BRL, convert with locked rates, and distribute via automated splits.',
          items: [
            {
              heading: 'BRL/USDT Conversion & Split',
              detail: 'Automated percentage and floor splits across branches, operators, and platform accounts.',
            },
            {
              heading: 'Dashboard & Observability',
              detail: 'Track PIX volume, 99.2% success rate, webhook queues, and ledger exports in real time.',
            },
          ],
        },
        wallet: {
          title: 'Segregated',
          accent: 'KYC wallets.',
          body: 'Units and partners operate isolated USDT wallets with role permissions and audit logs.',
          items: [
            {
              heading: 'Isolated brand balances',
              detail: 'Funds never commingle across units; each wallet tracks available USDT in real time.',
            },
            {
              heading: 'Compliance onboarding',
              detail: 'Structured KYC review with clear approval statuses and operational filters.',
            },
          ],
        },
        security: {
          title: 'Compliance &',
          accent: 'auditability.',
          body: 'Technology layer with HMAC signing, idempotency, and continuous monitoring. We are not a financial institution.',
          items: [
            {
              heading: 'Guaranteed idempotency',
              detail: 'Unique request keys prevent duplicate charges, conversions, or payouts.',
            },
            {
              heading: 'End-to-end audit trail',
              detail: 'Full trace from incoming PIX pay-in to locked FX rate and settled USDT ledger ID.',
            },
          ],
        },
        help: {
          title: 'Support &',
          accent: 'channels.',
          body: 'Dedicated commercial and engineering assistance for B2B integrations and sandbox onboarding.',
          items: [
            {
              heading: 'Commercial & Partnerships',
              detail: 'Volume review, custom fee tiers, and white-label onboarding.',
            },
            {
              heading: 'Engineering Support',
              detail: 'Direct guidance on REST API integration, HMAC webhooks, and sandbox testing.',
            },
          ],
        },
        contact: {
          title: 'Talk to a',
          accent: 'specialist.',
          body: 'Questions about PIX + USDT infrastructure, APIs, or commercial partnerships? Send us a note.',
          emailLabel: 'Work email',
          emailPlaceholder: 'you@company.com',
          msgLabel: 'Message',
          msgPlaceholder: 'Tell us briefly about your operation...',
          submitBtn: 'Send message',
          sentText: 'Message received. Our team will reply within 1 business day.',
          errEmail: 'Please enter a valid email address.',
          errMsg: 'Please enter a brief message.',
        },
        ctaBtn: 'Request proposal',
      },
    },
  },

  es: {
    metaTitle: 'COINPAG — Infraestructura PIX y USDT para Empresas',
    header: {
      home: 'Inicio',
      about: 'Empresa',
      blog: 'Blog',
      pages: 'Módulos',
      contact: 'Contacto',
      cta: 'Integrar ahora',
      pagesMenu: {
        markets: 'PIX y USDT',
        wallet: 'Carteras KYC',
        security: 'Compliance',
        pricing: 'API y Sandbox',
        help: 'Soporte',
      },
    },
    hero: {
      line1: 'Cobra PIX y',
      line2: 'liquida USDT',
      line3Prefix: 'en ',
      line3Accent: 'segundos.',
      description:
        'Infraestructura de pagos PIX y USDT para empresas con conversión instantánea, carteras segregadas y una API simple. Sin tasas abusivas, integra en minutos.',
      primaryCta: 'Integrar ahora',
      secondaryCta: 'Ver API y Docs',
    },
    logos: {
      prefix: 'Infraestructura diseñada para ',
      accent: 'empresas en escala',
      items: ['fintechs', 'saas', 'ecommerce', 'plataformas', 'comercio', 'movilidad'],
    },
    wallet: {
      line1: 'Carteras USDT',
      line2Prefix: 'por ',
      line2Accent: 'unidad.',
      description:
        'Abre cuentas KYC con roles y saldos aislados por filial o socio. Convierte PIX a USDT y liquida en el mismo panel.',
      bullets: [
        'Conversión BRL/USDT al instante',
        'Saldos segregados con KYC',
        'Trazabilidad y auditoría total.',
      ],
      cta: 'Pedir propuesta',
      phoneTitle: 'Carteras',
      allTime: 'en liquidación',
      depositBtn: 'Convertir',
      withdrawBtn: 'Liquidar',
      assetsLabel: 'Unidades',
      assets: [
        {
          symbol: 'BTC',
          name: 'USDT · Este',
          balance: '$12,480.00 USDT',
          change: '1.8s',
          spotPrice: '5,6362 BRL/USDT',
          tooltipValue: '$6,345',
        },
        {
          symbol: 'ETH',
          name: 'Hub Norte',
          balance: '$8,798.23 USDT',
          change: '99.2%',
          spotPrice: '5,6362 BRL/USDT',
          tooltipValue: '$3,412',
        },
        {
          symbol: 'LTC',
          name: 'Marca Atlas',
          balance: '$3,258.10 USDT',
          change: '63% split',
          spotPrice: '5,6362 BRL/USDT',
          tooltipValue: '$2,980',
        },
        {
          symbol: 'DAI',
          name: 'Red Sur',
          balance: '$1,563.54 USDT',
          change: 'KYC OK',
          spotPrice: '1.00 USD',
          tooltipValue: '$1,520',
        },
        {
          symbol: 'SOL',
          name: 'Cuenta Matriz',
          balance: '$6,450.63 USDT',
          change: '24/7',
          spotPrice: '5,6362 BRL/USDT',
          tooltipValue: '$5,890',
        },
      ],
    },
    security: {
      line1Accent: 'Compliance',
      line2: 'por diseño nativo',
      description:
        'Capa tecnológica con webhooks HMAC, idempotencia por operación y conciliación única sin saldos duplicados.',
      metrics: [
        { value: '0', suffix: '.', label: 'Saldos duplicados' },
        { value: '1.8', suffix: 's', label: 'Liquidación PIX/USDT' },
        { value: '99.2', suffix: '%', label: 'Tasa de éxito' },
        { value: '7', suffix: 'd', label: 'Go-live en sandbox' },
      ],
      phoneTitle: 'Verificación',
      verifyTitle: 'Firma segura',
      verifyHint: 'Código enviado al dispositivo autorizado terminal 7512',
      verifySuccess: 'Operación validada con idempotencia.',
      verifyMinError: 'Ingresa al menos 4 dígitos para validar.',
      verifyResent: 'Nuevo código enviado a •••• 7512.',
      enterCodeBtn: 'Confirmar',
      forgotPin: '¿Necesitas soporte técnico?',
    },
    bento: {
      line1Prefix: 'Módulos para ',
      line1Accent: 'cobrar,',
      line2Accent: 'convertir y liquidar',
      line2Suffix: ' USDT.',
      primaryCta: 'Pedir propuesta',
      secondaryCta: 'Ver todos los módulos',
      learnMore: 'Ver detalles',
      phoneHeader: 'Operación USDT',
      totalVolume: 'Volumen PIX · hoy',
      currentAssets: 'Liquidaciones recientes',
      cards: {
        wide: {
          title: 'PIX y USDT en una API',
          body: 'Cobra por PIX, convierte BRL/USDT con tasa registrada en el evento y liquida con idempotencia.',
        },
        wallet: {
          title: 'Carteras y cuentas KYC',
          body: 'Abre cuentas segregadas por filial o socio con roles, límites y saldos aislados.',
        },
        split: {
          title: 'Split y liquidación',
          body: 'Distribuye porcentajes y mínimos en USDT entre unidades, operadores y plataforma.',
        },
        webhooks: {
          title: 'Webhooks y conciliación',
          body: 'Eventos firmados con HMAC y reintentos cerrando el extracto en el mismo ID.',
        },
        analytics: {
          title: 'Panel, colas y APIs',
          body: 'Monitorea tasa de éxito, colas y prueba rutas de conversión en sandbox antes de salir.',
        },
      },
    },
    limeBanner: {
      line1: 'Integra PIX y USDT',
      line2: 'en tu operación hoy.',
      description:
        'Sandbox completo, llaves por equipo y tu primer flujo de conversión BRL/USDT activo en unos 7 días.',
      primaryCta: 'Pedir propuesta',
      secondaryCta: 'Explorar sandbox',
    },
    walkthrough: {
      line1: 'Mira qué fácil es',
      line2Prefix: 'integrar ',
      line2Accent: 'COINPAG API.',
      cta: 'Pedir propuesta',
      phoneTitle: 'Orquestación',
      currentAssets: 'Eventos recientes',
      steps: [
        {
          title: 'Activa llaves en sandbox',
          description:
            'Usa el mismo contrato de producción en pruebas con llaves por equipo y webhooks simulados.',
          screenLabel: 'Paso 01 · Sandbox',
          screenHeadline: 'POST /v1/payouts · 201 Created',
        },
        {
          title: 'Crea carteras con KYC',
          description:
            'Separa saldos por unidad, filial o socio con aprobación de compliance y traza de auditoría.',
          screenLabel: 'Paso 02 · Carteras KYC',
          screenHeadline: 'Saldos aislados por unidad',
        },
        {
          title: 'Cobra PIX y liquida USDT',
          description:
            'Convierte BRL/USDT con tasa registrada, ejecuta split automático y concilia en el mismo ID.',
          screenLabel: 'Paso 03 · Liquidación',
          screenHeadline: 'BRL/USDT liquidado en 1,8 s',
        },
      ],
    },
    integrations: {
      line1: 'Módulos integrados',
      line2: 'en un solo contrato',
      line3Accent: 'para tu operación.',
      description:
        'Orquestación PIX, conversión BRL/USDT, split automático, webhooks firmados y carteras segregadas con observabilidad en tiempo real.',
      primaryCta: 'Pedir propuesta',
      secondaryCta: 'Ver API y Docs',
      phoneHeader: 'Módulos',
      cardCtaPrefix: 'Integrar ',
      cards: [
        {
          id: 'bitcoin',
          name: 'USDT',
          category: 'Liquidación cripto',
          badge: 'Activo',
          description:
            'Liquidado, en tránsito y la última tasa BRL/USDT registrada bajo el mismo identificador único.',
        },
        {
          id: 'ethereum',
          name: 'PIX Orquestación',
          category: 'Cobro y payout',
          badge: '1.8s',
          description:
            'Enrutamiento inteligente con fallback listo, estados canónicos y clave idempotente sin duplicados.',
        },
        {
          id: 'solana',
          name: 'Conversión',
          category: 'Par BRL/USDT',
          badge: 'Instant',
          description:
            'Cada conversión registra origen fiduciario, destino USDT y progreso en tiempo real por webhook.',
        },
        {
          id: 'litecoin',
          name: 'Split',
          category: 'Reparto por contrato',
          badge: 'Auto',
          description:
            'Distribuye porcentajes y mínimos sobre el monto convertido entre unidades, socios y plataforma.',
        },
        {
          id: 'cardano',
          name: 'Webhooks',
          category: 'Firma HMAC',
          badge: '200 OK',
          description:
            'Reintentos automáticos y alertas operativas cerrando la conciliación sin reabrir el pedido.',
        },
        {
          id: 'dai',
          name: 'Carteras KYC',
          category: 'Saldos segregados',
          badge: 'Audit',
          description:
            'Unidades y socios con límites propios, roles de acceso y extractos independientes en USDT.',
        },
      ],
    },
    testimonials: {
      line1: 'Activaron USDT.',
      line2Prefix: 'La infra ',
      line2Accent: 'respondió.',
      description:
        'Testimonios de operaciones B2B que integran PIX, conversión y liquidación en USDT con previsibilidad.',
      cta: 'Pedir propuesta',
      columns: [
        [
          {
            id: 'ricardo-leme',
            title: '“Integración en menos de 1 día”',
            quote:
              'Tras aprobar compliance, la documentación clara nos permitió activar toda la operación en menos de 24 horas.',
            name: 'Ricardo Leme',
            handle: 'Software · Movilidad',
            avatarVariant: 'beard',
          },
          {
            id: 'atlas-pay',
            title: '“Saldos claros por unidad”',
            quote:
              'Separamos filiales y socios en carteras USDT aisladas con conciliación automática en un mismo ID.',
            name: 'Lucas Andrade',
            handle: 'Fintech · Pagos',
            avatarVariant: 'shortHair',
          },
          {
            id: 'global-cargo',
            title: '“Liquidación sin fricción”',
            quote:
              'Nuestro equipo financiero sigue cada conversión BRL/USDT con tasa fija registrada directo en el extracto.',
            name: 'Marcos Silva',
            handle: 'Importación · B2B',
            avatarVariant: 'glasses',
          },
        ],
        [
          {
            id: 'jrx-saas',
            title: '“Mucha más transparencia”',
            quote:
              'Hubs y apps pasaron a compartir la misma orquestación, con permisos y volúmenes segregados por negocio.',
            name: 'Equipo JRX',
            handle: 'SaaS · Suscripciones',
            avatarVariant: 'longHair',
          },
          {
            id: 'emitfy',
            title: '“Cero fricción al convertir”',
            quote:
              'Menos soporte, menos objeciones y mayor previsibilidad en USDT. Infraestructura insuperable para nosotros.',
            name: 'Equipo Emitfy',
            handle: 'SaaS · Operaciones',
            avatarVariant: 'cap',
          },
          {
            id: 'payhub-br',
            title: '“Split exacto en cada pedido”',
            quote:
              'Automatizamos el reparto entre plataforma y sellers sin planillas ni conciliaciones manuales.',
            name: 'Clara Nunes',
            handle: 'Plataformas · Split',
            avatarVariant: 'bob',
          },
        ],
        [
          {
            id: 'sinatelecom',
            title: '“+15% en nuestra conversión”',
            quote:
              'Liquidación USDT práctica y automatizada. Sin fallos en transacciones y con reintentos inteligentes.',
            name: 'SinaTelecom',
            handle: 'Telecom · Escala',
            avatarVariant: 'shortHair',
          },
          {
            id: 'veloce-mob',
            title: '“Webhooks confiables 24/7”',
            quote:
              'Eventos HMAC con colas observables mantienen nuestro ERP sincronizado al instante con cada liquidación.',
            name: 'Fernanda Costa',
            handle: 'Movilidad · API',
            avatarVariant: 'bob',
          },
          {
            id: 'norte-ecom',
            title: '“Sandbox igual a producción”',
            quote:
              'En 7 días validamos todas las rutas de PIX y payout USDT con llaves aisladas y soporte de ingeniería.',
            name: 'Daniel Park',
            handle: 'E-commerce · B2B',
            avatarVariant: 'beard',
          },
        ],
      ],
    },
    resources: {
      titlePrefix: 'Guías y ',
      titleAccent: 'recursos.',
      description:
        'Materiales técnicos y operativos sobre PIX, conversión BRL/USDT, split y conciliación para equipos B2B.',
      learnMore: 'Leer artículo',
      browseAll: 'Ver documentación',
      close: 'Cerrar',
      cta: 'Pedir propuesta',
      articles: [
        {
          id: 'trade-btc-phone',
          category: 'APIs',
          date: '2026',
          title: 'Cómo integrar PIX y liquidación USDT en 7 días',
          image: resourcePixUsdtTradeImg,
          imageAlt:
            'Bloques isométricos con tarjetas de liquidación y conversión en tiempo real en COINPAG',
          readTime: '4 min de lectura',
          summary:
            'Descubre cómo estructurar sandbox, llaves por equipo, cobros PIX y conversión BRL/USDT bajo un solo contrato.',
          paragraphs: [
            'Las operaciones B2B que cobran en reales y liquidan en USDT requieren una sola capa predecible. Con la API de COINPAG, cada cobro PIX genera un evento idempotente que registra la tasa y dispara la liquidación.',
            'En el entorno sandbox validas payloads, estados canónicos (Solicitada, En conversión, Liquidada) y firmas HMAC antes de pasar a producción.',
          ],
        },
        {
          id: 'secure-crypto-wallet-2024',
          category: 'Compliance',
          date: '2026',
          title: 'Carteras KYC segregadas y conciliación por ID',
          image: '/assets/resource-secure-wallet.png',
          imageAlt:
            'Candado isométrico representando compliance estructurado, auditoría y protección de saldos USDT',
          readTime: '6 min de lectura',
          summary:
            'Cómo aislar saldos por filial, aplicar reglas de split y mantener trazabilidad completa en tesorería.',
          paragraphs: [
            'Las plataformas multi-unidad y software houses no pueden mezclar saldos de distintos clientes. Las carteras segregadas con KYC aseguran límites, roles y extractos independientes por operación.',
            'Con webhooks firmados y conciliación en el mismo ID, ingeniería y finanzas consultan exactamente el mismo estado en tiempo real.',
          ],
        },
      ],
    },
    downloadBanner: {
      line1Accent: 'Lleva ',
      line1Suffix: 'tu operación',
      line2: 'PIX y USDT al siguiente nivel.',
      description:
        'Habla con un especialista y accede a una infraestructura preparada para acompañar el crecimiento de tu empresa.',
      primaryCta: 'Pedir propuesta',
      secondaryCta: 'Ver API Sandbox',
    },
    footer: {
      cardTitle: 'Empieza a integrar hoy.',
      cardDescription:
        'Activa PIX, conversión BRL/USDT, split y webhooks en sandbox con acompañamiento técnico.',
      cardCta: 'Pedir propuesta',
      mainPagesTitle: 'Módulos',
      utilityPagesTitle: 'Producto',
      templatePagesTitle: 'Empresa y Legal',
      investorsTitle: 'Inversores',
      mainCol1: ['Carteras KYC', 'Liquidación USDT', 'Conversión BRL/USDT', 'Orquestación PIX', 'Split y liquidación', 'Webhooks HMAC'],
      mainCol2: ['Panel operativo', 'APIs y Sandbox', 'Importación B2B', 'Fintechs', 'SaaS y Plataformas'],
      mainCol3: ['E-commerce', 'Movilidad', 'Pedir propuesta'],
      utilityCol: ['Visión general', 'Documentación API', 'Eventos Webhook', 'Entorno Sandbox'],
      templateCol: ['Inicio', 'Verticales B2B', 'Compliance', 'Términos de uso', 'Privacidad', 'Política de cookies'],
      investorsCol: ['Pitch Deck', 'Mercado TAM/SAM/SOM', 'Modelo y Unit Economics', 'Ronda y Data Room'],
      copyrightPrefix: 'Copyright © COINPAG B2B | Infraestructura tecnológica ',
      copyrightLink1: 'PIX & USDT',
      copyrightMid: ' · ',
      copyrightLink2: 'Estado de API',
    },
    modals: {
      proposal: {
        titlePrefix: 'Solicita una ',
        titleAccent: 'propuesta.',
        subtitle:
          'Tu operación está cerca de un nuevo nivel. Completa tus datos para recibir condiciones comerciales.',
        segmentLabel: '¿Cuál es tu segmento?',
        segments: [
          'SaaS',
          'Electrónica',
          'Marketplace',
          'Fintech',
          'Eventos / Tickets',
          'Telecom',
          'Educación',
          'Importación',
          'Remesas internacionales',
          'Otro',
        ],
        volumeLabel: '¿Cuál es tu volumen mensual aproximado?',
        volumes: ['Hasta R$ 100K', 'R$ 100K – R$ 500K', 'R$ 500K – R$ 1M', 'R$ 1M – R$ 5M', 'R$ 5M+'],
        goalLabel: '¿Qué estás buscando?',
        goals: [
          'Infraestructura de pagos',
          'Conciliación y liquidación',
          'APIs / integración',
          'Alianza',
          'Otro',
        ],
        companyLabel: 'Empresa',
        companyPlaceholder: 'Tu Empresa S.A.',
        emailLabel: 'Correo corporativo',
        emailPlaceholder: 'tu@empresa.com',
        submitBtn: 'Solicitar propuesta',
        footnote: 'Condiciones sujetas a análisis comercial y de compliance. Volúmenes en BRL.',
        errorCompany: 'Ingresa el nombre de tu empresa.',
        errorEmail: 'Ingresa un correo corporativo válido.',
        successTitle: 'Propuesta solicitada con éxito',
        successBody:
          'Nuestro equipo comercial revisará tu perfil y enviará el acceso a sandbox y condiciones en menos de 1 día hábil.',
        newRequestBtn: 'Enviar otra solicitud',
      },
      apiDocs: {
        titlePrefix: 'APIs REST y ',
        titleAccent: 'Sandbox.',
        subtitle:
          'El mismo contrato para convertir BRL y liquidar USDT en pruebas y en producción.',
        copyBtn: 'Copiar',
        copiedBtn: 'Copiado',
        responseLabel: 'Respuesta · 201 Created',
        highlights: [
          'Clave idempotente por operación (cero saldos duplicados)',
          'Webhooks firmados con HMAC y reintento automático',
          'Primer flujo de conversión activo en ~7 días',
        ],
        proposalCta: 'Solicitar credenciales de sandbox',
      },
      sections: {
        about: {
          title: 'Infraestructura tecnológica',
          accent: 'PIX & USDT.',
          body: 'Todo lo que tu operación B2B necesita para cobrar vía PIX, convertir y liquidar en USDT con compliance y trazabilidad.',
          items: [
            {
              heading: 'Flexibilidad total',
              detail: 'Activa liquidación en USDT, carteras segregadas y conversión entre saldos según tu operación.',
            },
            {
              heading: 'Rapidez para empezar',
              detail: 'Sandbox completo, llaves por equipo y tu primer flujo de conversión en unos 7 días.',
            },
          ],
        },
        blog: {
          title: 'Guías técnicas y',
          accent: 'contenido.',
          body: 'Artículos prácticos sobre arquitectura de pagos PIX + USDT, idempotencia, split y conciliación.',
          items: [
            {
              heading: 'Orquestación PIX con liquidación USDT',
              detail: 'Cómo mantener estados canónicos y una latencia media de 1,8 s en liquidación cripto.',
            },
            {
              heading: 'Conciliación única en un solo ID',
              detail: 'Unificando eventos webhook, conversiones y extractos para tu equipo financiero.',
            },
          ],
        },
        markets: {
          title: 'Módulos PIX y',
          accent: 'liquidación USDT.',
          body: 'El mismo contrato operativo para cobrar en BRL, convertir con tasa fija y distribuir vía split.',
          items: [
            {
              heading: 'Conversión BRL/USDT y Split',
              detail: 'Reparto automático con porcentajes y mínimos entre filiales, socios y plataforma.',
            },
            {
              heading: 'Panel y Observabilidad',
              detail: 'Sigue volumen PIX, tasa de éxito del 99,2%, colas de webhooks y exportaciones.',
            },
          ],
        },
        wallet: {
          title: 'Carteras y',
          accent: 'cuentas KYC.',
          body: 'Unidades y socios con carteras USDT segregadas, roles de acceso y traza de auditoría.',
          items: [
            {
              heading: 'Saldos aislados por marca',
              detail: 'Los fondos no se mezclan entre unidades; cada cartera muestra su saldo disponible en vivo.',
            },
            {
              heading: 'Onboarding con compliance',
              detail: 'Aprobación estructurada con estados y filtros claros en el panel operativo.',
            },
          ],
        },
        security: {
          title: 'Compliance y',
          accent: 'auditoría.',
          body: 'Capa tecnológica con firma HMAC, idempotencia y monitoreo continuo. No somos institución financiera.',
          items: [
            {
              heading: 'Idempotencia garantizada',
              detail: 'Claves únicas por solicitud evitan cobros o liquidaciones duplicadas.',
            },
            {
              heading: 'Traza de auditoría completa',
              detail: 'Registro de extremo a extremo desde el PIX recibido hasta el ID de liquidación USDT.',
            },
          ],
        },
        help: {
          title: 'Canales de',
          accent: 'atención.',
          body: 'Soporte comercial y técnico dedicado para integraciones B2B, sandbox y seguimiento operativo.',
          items: [
            {
              heading: 'Comercial y Alianzas',
              detail: 'Análisis de volumen, tarifas a medida y onboarding white label.',
            },
            {
              heading: 'Soporte de Ingeniería',
              detail: 'Apoyo directo en APIs REST, webhooks HMAC y pruebas en sandbox.',
            },
          ],
        },
        contact: {
          title: 'Habla con un',
          accent: 'especialista.',
          body: '¿Dudas sobre infraestructura PIX + USDT, APIs o alianzas comerciales? Envíanos un mensaje.',
          emailLabel: 'Correo corporativo',
          emailPlaceholder: 'tu@empresa.com',
          msgLabel: 'Mensaje',
          msgPlaceholder: 'Cuéntanos brevemente sobre tu operación...',
          submitBtn: 'Enviar mensaje',
          sentText: 'Mensaje recibido. Nuestro equipo responderá en menos de 1 día hábil.',
          errEmail: 'Ingresa un correo válido.',
          errMsg: 'Escribe un breve mensaje.',
        },
        ctaBtn: 'Pedir propuesta',
      },
    },
  },
};
