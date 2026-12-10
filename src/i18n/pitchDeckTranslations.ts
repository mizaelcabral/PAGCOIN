import type { Locale } from './translations';

export interface PitchDeckContent {
  metaTitle: string;
  backToHome: string;
  kicker: string;
  slideNav: {
    id: string;
    num: string;
    label: string;
  }[];
  hero: {
    line1: string;
    line2: string;
    line3Accent: string;
    description: string;
    primaryCta: string;
    printCta: string;
    kpis: {
      value: string;
      suffix: string;
      label: string;
    }[];
  };
  problem: {
    index: string;
    line1: string;
    line2: string;
    line3Accent: string;
    description: string;
    bullets: string[];
    tableHeaders: {
      dimension: string;
      legacy: string;
      coinpag: string;
    };
    rows: {
      dimension: string;
      legacy: string;
      coinpag: string;
    }[];
  };
  solution: {
    index: string;
    line1Prefix: string;
    line1Accent: string;
    line2: string;
    description: string;
    wide: {
      title: string;
      body: string;
      tag: string;
    };
    cards: {
      title: string;
      body: string;
    }[];
  };
  market: {
    index: string;
    line1: string;
    line2: string;
    description: string;
    tiers: {
      code: string;
      value: string;
      label: string;
      detail: string;
    }[];
  };
  businessModel: {
    index: string;
    line1: string;
    line2Accent: string;
    description: string;
    streams: {
      num: string;
      title: string;
      metric: string;
      body: string;
    }[];
    simulator: {
      title: string;
      subtitle: string;
      scenarioLabel: string;
      takeRateLabel: string;
      monthlyRevLabel: string;
      annualRunRateLabel: string;
      grossMarginLabel: string;
      disclaimer: string;
      scenarios: {
        id: string;
        label: string;
        tpvMillions: number;
      }[];
    };
  };
  traction: {
    index: string;
    line1: string;
    line2Accent: string;
    description: string;
    metrics: {
      value: string;
      suffix: string;
      label: string;
    }[];
    roadmapTitle: string;
    milestones: {
      period: string;
      title: string;
      detail: string;
      active?: boolean;
    }[];
  };
  round: {
    index: string;
    line1: string;
    line2Accent: string;
    description: string;
    highlights: {
      label: string;
      value: string;
    }[];
    allocationTitle: string;
    allocations: {
      label: string;
      pct: number;
      detail: string;
    }[];
    primaryCta: string;
    secondaryCta: string;
  };
}

export const PITCH_DECK_TRANSLATIONS: Record<Locale, PitchDeckContent> = {
  pt: {
    metaTitle: 'COINPAG — Pitch Deck para Investidores',
    backToHome: 'Voltar para o site',
    kicker: 'COINPAG · Investor Pitch Deck · 2026',
    slideNav: [
      { id: 'deck-cover', num: '01', label: 'Tese' },
      { id: 'deck-problem', num: '02', label: 'Problema' },
      { id: 'deck-solution', num: '03', label: 'Produto' },
      { id: 'deck-market', num: '04', label: 'Mercado' },
      { id: 'deck-model', num: '05', label: 'Modelo' },
      { id: 'deck-roadmap', num: '06', label: 'Roadmap' },
      { id: 'deck-round', num: '07', label: 'Rodada' },
    ],
    hero: {
      line1: 'A infraestrutura B2B',
      line2: 'entre o PIX e o',
      line3Accent: 'dólar digital.',
      description:
        'A COINPAG conecta a maior rede de pagamentos instantâneos da América Latina à liquidação programável em USDT — com conversão em segundos, carteiras segregadas com KYC e conciliação única via API.',
      primaryCta: 'Agendar com founders',
      printCta: 'Imprimir / Salvar PDF',
      kpis: [
        { value: '1.8', suffix: 's', label: 'Liquidação média PIX → USDT' },
        { value: '99.2', suffix: '%', label: 'Taxa de aprovação operacional' },
        { value: '7', suffix: 'd', label: 'Go-live do sandbox à produção' },
        { value: '24', suffix: '/7', label: 'Tesouraria e conversão contínua' },
      ],
    },
    problem: {
      index: '02. O Problema',
      line1: 'Pagamentos B2B ainda',
      line2: 'travam na fronteira',
      line3Accent: 'do câmbio tradicional.',
      description:
        'Empresas brasileiras e plataformas cross-border perdem margem e previsibilidade ao depender de bancos correspondentes, fechamento de câmbio manual e múltiplas conciliações desconectadas.',
      bullets: [
        'Liquidação internacional leva de D+2 a D+5 úteis e para nos fins de semana.',
        'Spreads ocultos e taxas intermediárias consomem de 3,5% a 6,0% por operação.',
        'Falta de rastreabilidade ponta a ponta entre o PIX recebido e a liquidação em dólar.',
      ],
      tableHeaders: {
        dimension: 'Critério operacional',
        legacy: 'Câmbio tradicional',
        coinpag: 'Infraestrutura COINPAG',
      },
      rows: [
        { dimension: 'Tempo de liquidação', legacy: 'D+2 a D+5 úteis', coinpag: '1.8 segundos' },
        { dimension: 'Janela de operação', legacy: 'Horário bancário', coinpag: '24/7 · 365 dias' },
        { dimension: 'Custo efetivo total', legacy: '3,5% a 6,0%', coinpag: 'Spread B2B transparente' },
        { dimension: 'Split & conciliação', legacy: 'Manual em planilhas', coinpag: '1 ID único + HMAC' },
        { dimension: 'Segregação por filial', legacy: 'Conta única', coinpag: 'Carteiras KYC isoladas' },
      ],
    },
    solution: {
      index: '03. Solução & Diferencial',
      line1Prefix: 'Um único contrato de API ',
      line1Accent: 'do PIX',
      line2: 'à tesouraria em USDT.',
      description:
        'Substituímos integrações fragmentadas por uma camada orquestrada com idempotência nativa, conversão instantânea BRL/USDT e governança por unidade de negócio.',
      wide: {
        title: 'Orquestração PIX ↔ USDT em tempo real',
        body: 'Cada cobrança PIX dispara cotação travada, conversão automática para USDT e confirmação por webhook assinado em menos de 2 segundos — sem saldo duplicado.',
        tag: 'Core Engine · API REST + Webhooks HMAC',
      },
      cards: [
        {
          title: 'Carteiras KYC segregadas',
          body: 'Contas independentes por filial, marca ou parceiro com papéis de acesso, limites e trilha auditável.',
        },
        {
          title: 'Split programável',
          body: 'Rateio automático de percentuais e pisos sobre o valor liquidado direto na origem da transação.',
        },
        {
          title: 'Compliance by design',
          body: 'Chaves de idempotência, estados canônicos, monitoramento KYT/AML e reconciliação em identificador único.',
        },
        {
          title: 'Integração em 7 dias',
          body: 'Ambiente sandbox completo com chaves por equipe e documentação direta para times de engenharia.',
        },
      ],
    },
    market: {
      index: '04. Oportunidade de Mercado',
      line1: 'O maior trilho instantâneo da LatAm',
      line2: 'conectado ao USDT.',
      description:
        'O Brasil combina adoção massiva do PIX com a maior demanda empresarial da América Latina por liquidação em dólar digital (USDT) para comércio exterior, tecnologia e plataformas digitais.',
      tiers: [
        {
          code: 'TAM · Mercado Endereçável Total',
          value: 'US$ 4,8 Tri',
          label: 'Volume anual PIX + fluxos B2B LatAm',
          detail: 'Mais de 160 milhões de usuários ativos no PIX e crescimento contínuo em liquidações digitais.',
        },
        {
          code: 'SAM · Mercado Endereçável Útil',
          value: 'US$ 140 Bi',
          label: 'Liquidação B2B em stablecoins e cross-border',
          detail: 'Fintechs, importadoras, plataformas SaaS, e-commerces internacionais e operações multi-unidade.',
        },
        {
          code: 'SOM · Meta de Captura (36 meses)',
          value: 'US$ 1,2 Bi',
          label: 'TPV anualizado em clientes B2B recorrentes',
          detail: 'Foco em contas de alto volume com recorrência mensal e alto custo de troca (stickiness de API).',
        },
      ],
    },
    businessModel: {
      index: '05. Modelo de Negócios',
      line1: 'Receita recorrente atrelada',
      line2Accent: 'ao volume transacionado.',
      description:
        'Monetização composta por spread transparente na conversão BRL/USDT, tarifa por liquidação PIX/split e planos Enterprise para carteiras segregadas.',
      streams: [
        {
          num: '01',
          title: 'Spread FX BRL ↔ USDT',
          metric: '0,45% – 0,85% por conversão',
          body: 'Margem previsível em cada conversão instantânea, escalando diretamente com o TPV dos clientes.',
        },
        {
          num: '02',
          title: 'Fee de Orquestração & Split',
          metric: 'Por evento PIX / Payout',
          body: 'Cobrança por transação processada, split multi-destinatário e liquidação on-chain programada.',
        },
        {
          num: '03',
          title: 'Licença Infraestrutura B2B',
          metric: 'Recorrência mensal Enterprise',
          body: 'Acesso a carteiras KYC isoladas por filial, SLA dedicado, webhooks de alta vazão e suporte técnico.',
        },
      ],
      simulator: {
        title: 'Simulador de Escala & Unit Economics',
        subtitle: 'Selecione um cenário de TPV mensal para projetar o potencial de receita (take rate base de 0,65%).',
        scenarioLabel: 'Volume mensal processado (TPV)',
        takeRateLabel: 'Take rate médio',
        monthlyRevLabel: 'Receita mensal',
        annualRunRateLabel: 'Run-rate anual (ARR)',
        grossMarginLabel: 'Margem bruta alvo',
        disclaimer: 'Projeção ilustrativa baseada em unit economics alvo B2B (take rate líquido de 0,65% e margem bruta de 74%).',
        scenarios: [
          { id: '25m', label: 'R$ 25M / mês', tpvMillions: 25 },
          { id: '100m', label: 'R$ 100M / mês', tpvMillions: 100 },
          { id: '300m', label: 'R$ 300M / mês', tpvMillions: 300 },
          { id: '750m', label: 'R$ 750M / mês', tpvMillions: 750 },
        ],
      },
    },
    traction: {
      index: '06. Execução & Roadmap',
      line1: 'Arquitetura pronta para',
      line2Accent: 'escala institucional.',
      description:
        'Nossa fundação tecnológica foi desenhada para eliminar retrabalho operacional desde o primeiro cliente e sustentar expansão acelerada na América Latina.',
      metrics: [
        { value: '0', suffix: '.', label: 'Saldos duplicados' },
        { value: '1.8', suffix: 's', label: 'Latência PIX/USDT' },
        { value: '99.2', suffix: '%', label: 'Taxa de sucesso' },
        { value: '7', suffix: 'd', label: 'Tempo de integração' },
      ],
      roadmapTitle: 'Marcos de execução 2026 – 2027',
      milestones: [
        {
          period: 'Q1–Q2 2026',
          title: 'Core API PIX ↔ USDT & Sandbox Público',
          detail: 'Lançamento da camada unificada, webhooks HMAC, split automático e onboarding das primeiras verticais B2B.',
          active: true,
        },
        {
          period: 'Q3 2026',
          title: 'Escala Comercial & Carteiras Multi-Entidade',
          detail: 'Expansão para fintechs, importadoras e marketplaces com gestão isolada por CNPJ e painel de conciliação.',
        },
        {
          period: 'Q4 2026',
          title: 'Liquidez Institucional Direta & KYT Automatizado',
          detail: 'Aumento de margem bruta via provedores de liquidez diretos e automação integral de regras regulatórias.',
        },
        {
          period: '2027',
          title: 'Corredores LatAm (MX · CO · AR → USDT)',
          detail: 'Replicação do motor de liquidação instantânea conectando trilhos locais da América Latina à mesma API.',
        },
      ],
    },
    round: {
      index: '07. A Rodada & Uso de Capital',
      line1: 'Parceiros estratégicos para',
      line2Accent: 'acelerar a infraestrutura.',
      description:
        'Buscamos investidores com experiência em fintech, infraestrutura financeira e B2B para acelerar liquidez, compliance regulatório e aquisição de contas enterprise pelos próximos 18 meses.',
      highlights: [
        { label: 'Estágio', value: 'Seed · Rodada Aberta' },
        { label: 'Runway alvo', value: '18 a 24 meses' },
        { label: 'Foco principal', value: 'TPV B2B + Liquidez + Licenciamento' },
      ],
      allocationTitle: 'Alocação planejada dos recursos',
      allocations: [
        {
          label: 'Engenharia, API & Segurança',
          pct: 40,
          detail: 'Alta disponibilidade, redundância de trilhos PIX/USDT e observabilidade.',
        },
        {
          label: 'Liquidez, Tesouraria & Compliance',
          pct: 25,
          detail: 'Capital de giro para liquidação instantânea, KYC/KYT e estrutura regulatória.',
        },
        {
          label: 'Go-to-Market B2B & Parcerias',
          pct: 25,
          detail: 'Vendas consultivas enterprise, canais de distribuição e integração assistida.',
        },
        {
          label: 'Operações & Expansão LatAm',
          pct: 10,
          detail: 'Estrutura jurídica e preparação de novos corredores regionais.',
        },
      ],
      primaryCta: 'Solicitar Data Room & Call',
      secondaryCta: 'Explorar API & Docs',
    },
  },

  en: {
    metaTitle: 'COINPAG — Investor Pitch Deck',
    backToHome: 'Back to homepage',
    kicker: 'COINPAG · Investor Pitch Deck · 2026',
    slideNav: [
      { id: 'deck-cover', num: '01', label: 'Thesis' },
      { id: 'deck-problem', num: '02', label: 'Problem' },
      { id: 'deck-solution', num: '03', label: 'Product' },
      { id: 'deck-market', num: '04', label: 'Market' },
      { id: 'deck-model', num: '05', label: 'Model' },
      { id: 'deck-roadmap', num: '06', label: 'Roadmap' },
      { id: 'deck-round', num: '07', label: 'Round' },
    ],
    hero: {
      line1: 'The B2B rails',
      line2: 'connecting PIX to',
      line3Accent: 'digital dollars.',
      description:
        'COINPAG bridges Latin America’s largest instant payment network with programmable USDT settlement — delivering sub-2-second conversion, KYC-segregated wallets, and single-ID reconciliation via API.',
      primaryCta: 'Book founder call',
      printCta: 'Print / Save PDF',
      kpis: [
        { value: '1.8', suffix: 's', label: 'Average PIX → USDT settlement' },
        { value: '99.2', suffix: '%', label: 'Operational approval rate' },
        { value: '7', suffix: 'd', label: 'Sandbox to production go-live' },
        { value: '24', suffix: '/7', label: 'Always-on treasury & FX' },
      ],
    },
    problem: {
      index: '02. The Problem',
      line1: 'B2B payments still',
      line2: 'stall at legacy',
      line3Accent: 'FX borders.',
      description:
        'Brazilian enterprises and cross-border platforms bleed margin and speed relying on correspondent banks, manual FX desks, and disconnected ledger reconciliation.',
      bullets: [
        'Cross-border settlement takes T+2 to T+5 business days and freezes on weekends.',
        'Opaque spreads and intermediary fees drain 3.5% to 6.0% per transaction.',
        'Zero end-to-end traceability between incoming PIX pay-ins and USD settlement.',
      ],
      tableHeaders: {
        dimension: 'Operational criteria',
        legacy: 'Legacy FX rails',
        coinpag: 'COINPAG infrastructure',
      },
      rows: [
        { dimension: 'Settlement speed', legacy: 'T+2 to T+5 days', coinpag: '1.8 seconds' },
        { dimension: 'Operating window', legacy: 'Banking hours only', coinpag: '24/7 · 365 days' },
        { dimension: 'All-in cost', legacy: '3.5% to 6.0%', coinpag: 'Transparent B2B spread' },
        { dimension: 'Split & reconciliation', legacy: 'Manual spreadsheets', coinpag: 'Single ID + HMAC' },
        { dimension: 'Entity isolation', legacy: 'Single pooled account', coinpag: 'Segregated KYC wallets' },
      ],
    },
    solution: {
      index: '03. Solution & Moat',
      line1Prefix: 'One API contract from ',
      line1Accent: 'PIX',
      line2: 'to USDT treasury.',
      description:
        'We replace fragmented banking integrations with an orchestrated layer featuring native idempotency, instant BRL/USDT conversion, and per-entity governance.',
      wide: {
        title: 'Real-time PIX ↔ USDT orchestration',
        body: 'Every PIX pay-in locks FX pricing, converts automatically to USDT, and delivers a signed HMAC webhook confirmation in under 2 seconds — with zero duplicate balances.',
        tag: 'Core Engine · REST API + HMAC Webhooks',
      },
      cards: [
        {
          title: 'Segregated KYC wallets',
          body: 'Isolated accounts per branch, brand, or partner with role permissions, limits, and full audit trails.',
        },
        {
          title: 'Programmable split',
          body: 'Automated percentage and floor splits applied at settlement across operators, partners, and treasury.',
        },
        {
          title: 'Compliance by design',
          body: 'Idempotency keys, canonical transaction states, KYT/AML screening, and unified reconciliation IDs.',
        },
        {
          title: '7-day integration',
          body: 'Complete sandbox environment with team-scoped keys and clean documentation for engineering teams.',
        },
      ],
    },
    market: {
      index: '04. Market Opportunity',
      line1: 'LatAm’s largest instant rail',
      line2: 'meets global USDT liquidity.',
      description:
        'Brazil pairs universal PIX adoption with the strongest enterprise stablecoin demand in Latin America across cross-border trade, fintechs, SaaS, and digital marketplaces.',
      tiers: [
        {
          code: 'TAM · Total Addressable Market',
          value: '$4.8T',
          label: 'Annual PIX volume + LatAm B2B flows',
          detail: 'Over 160M active PIX participants and accelerating institutional digital settlement.',
        },
        {
          code: 'SAM · Serviceable Addressable Market',
          value: '$140B',
          label: 'B2B stablecoin & cross-border settlement',
          detail: 'Fintechs, importers, SaaS platforms, international e-commerce, and multi-entity networks.',
        },
        {
          code: 'SOM · 36-Month Target Capture',
          value: '$1.2B',
          label: 'Annualized TPV from recurring B2B accounts',
          detail: 'High-volume recurring enterprise volume with deep API switching costs.',
        },
      ],
    },
    businessModel: {
      index: '05. Business Model',
      line1: 'Recurring revenue compounding',
      line2Accent: 'with enterprise TPV.',
      description:
        'Layered monetization combining transparent BRL/USDT FX spreads, per-event PIX/split orchestration fees, and enterprise infrastructure subscriptions.',
      streams: [
        {
          num: '01',
          title: 'BRL ↔ USDT FX Spread',
          metric: '45 – 85 bps per conversion',
          body: 'Predictable take rate captured on every instant conversion, scaling linearly with client TPV.',
        },
        {
          num: '02',
          title: 'Orchestration & Split Fee',
          metric: 'Per PIX / Payout event',
          body: 'Transaction fee across pay-ins, multi-wallet splits, and scheduled on-chain USDT payouts.',
        },
        {
          num: '03',
          title: 'Enterprise Infrastructure SaaS',
          metric: 'Monthly platform retainer',
          body: 'Dedicated KYC wallet hierarchies, high-throughput webhooks, SLA guarantees, and engineering support.',
        },
      ],
      simulator: {
        title: 'Scale & Unit Economics Simulator',
        subtitle: 'Select a monthly TPV milestone to model revenue potential (at 0.65% blended take rate).',
        scenarioLabel: 'Monthly processed volume (TPV)',
        takeRateLabel: 'Blended take rate',
        monthlyRevLabel: 'Monthly revenue',
        annualRunRateLabel: 'Annualized run-rate',
        grossMarginLabel: 'Target gross margin',
        disclaimer: 'Illustrative projection based on B2B target unit economics (0.65% net take rate and 74% gross margin).',
        scenarios: [
          { id: '25m', label: 'R$ 25M / mo', tpvMillions: 25 },
          { id: '100m', label: 'R$ 100M / mo', tpvMillions: 100 },
          { id: '300m', label: 'R$ 300M / mo', tpvMillions: 300 },
          { id: '750m', label: 'R$ 750M / mo', tpvMillions: 750 },
        ],
      },
    },
    traction: {
      index: '06. Execution & Roadmap',
      line1: 'Architecture built for',
      line2Accent: 'institutional scale.',
      description:
        'Engineered from day one to eliminate reconciliation bottlenecks and power rapid B2B expansion across Brazil and Latin America.',
      metrics: [
        { value: '0', suffix: '.', label: 'Duplicate balances' },
        { value: '1.8', suffix: 's', label: 'PIX/USDT latency' },
        { value: '99.2', suffix: '%', label: 'Success rate' },
        { value: '7', suffix: 'd', label: 'Go-live speed' },
      ],
      roadmapTitle: 'Execution milestones 2026 – 2027',
      milestones: [
        {
          period: 'Q1–Q2 2026',
          title: 'Core PIX ↔ USDT API & Public Sandbox',
          detail: 'Unified contract release, signed HMAC webhooks, automated splits, and initial B2B vertical onboarding.',
          active: true,
        },
        {
          period: 'Q3 2026',
          title: 'Commercial Scale & Multi-Entity Wallets',
          detail: 'Expansion across fintechs, importers, and marketplaces with isolated entity ledgers and reconciliation console.',
        },
        {
          period: 'Q4 2026',
          title: 'Direct Institutional Liquidity & Automated KYT',
          detail: 'Gross margin expansion via direct liquidity desks and fully automated compliance workflows.',
        },
        {
          period: '2027',
          title: 'LatAm Corridors (MX · CO · AR → USDT)',
          detail: 'Replicating our instant rail architecture across key Latin American corridors under the same API.',
        },
      ],
    },
    round: {
      index: '07. The Round & Use of Funds',
      line1: 'Strategic partners to',
      line2Accent: 'scale the rails.',
      description:
        'We are partnering with fintech, payments, and B2B infrastructure investors to accelerate liquidity depth, regulatory compliance, and enterprise acquisition over the next 18 months.',
      highlights: [
        { label: 'Stage', value: 'Seed · Open Round' },
        { label: 'Target runway', value: '18 – 24 months' },
        { label: 'Core focus', value: 'B2B TPV + Liquidity + Licensing' },
      ],
      allocationTitle: 'Planned capital allocation',
      allocations: [
        {
          label: 'Engineering, API & Security',
          pct: 40,
          detail: 'High availability, multi-rail PIX/USDT redundancy, and observability.',
        },
        {
          label: 'Liquidity, Treasury & Compliance',
          pct: 25,
          detail: 'Instant settlement float, automated KYC/KYT, and regulatory architecture.',
        },
        {
          label: 'B2B Go-to-Market & Partnerships',
          pct: 25,
          detail: 'Enterprise sales, distribution channels, and white-glove integration.',
        },
        {
          label: 'Operations & LatAm Expansion',
          pct: 10,
          detail: 'Legal structure and groundwork for regional payment corridors.',
        },
      ],
      primaryCta: 'Request Data Room & Call',
      secondaryCta: 'Explore API & Docs',
    },
  },

  es: {
    metaTitle: 'COINPAG — Pitch Deck para Inversores',
    backToHome: 'Volver al sitio',
    kicker: 'COINPAG · Investor Pitch Deck · 2026',
    slideNav: [
      { id: 'deck-cover', num: '01', label: 'Tesis' },
      { id: 'deck-problem', num: '02', label: 'Problema' },
      { id: 'deck-solution', num: '03', label: 'Producto' },
      { id: 'deck-market', num: '04', label: 'Mercado' },
      { id: 'deck-model', num: '05', label: 'Modelo' },
      { id: 'deck-roadmap', num: '06', label: 'Roadmap' },
      { id: 'deck-round', num: '07', label: 'Ronda' },
    ],
    hero: {
      line1: 'La infraestructura B2B',
      line2: 'entre PIX y el',
      line3Accent: 'dólar digital.',
      description:
        'COINPAG conecta la mayor red de pagos instantáneos de América Latina con la liquidación programable en USDT: conversión en segundos, billeteras segregadas con KYC y conciliación única vía API.',
      primaryCta: 'Agendar con founders',
      printCta: 'Imprimir / Guardar PDF',
      kpis: [
        { value: '1.8', suffix: 's', label: 'Liquidación media PIX → USDT' },
        { value: '99.2', suffix: '%', label: 'Tasa de aprobación operativa' },
        { value: '7', suffix: 'd', label: 'Del sandbox a producción' },
        { value: '24', suffix: '/7', label: 'Tesorería y FX continuos' },
      ],
    },
    problem: {
      index: '02. El Problema',
      line1: 'Los pagos B2B aún',
      line2: 'se frenan en el',
      line3Accent: 'cambio tradicional.',
      description:
        'Empresas brasileñas y plataformas cross-border pierden margen y velocidad al depender de bancos corresponsales, mesas de cambio manuales y conciliaciones desconectadas.',
      bullets: [
        'La liquidación internacional tarda de D+2 a D+5 días hábiles y se detiene los fines de semana.',
        'Spreads ocultos y comisiones intermediarias consumen del 3,5% al 6,0% por operación.',
        'Falta de trazabilidad punta a punta entre el cobro PIX y la liquidación en dólares.',
      ],
      tableHeaders: {
        dimension: 'Criterio operativo',
        legacy: 'Cambio tradicional',
        coinpag: 'Infraestructura COINPAG',
      },
      rows: [
        { dimension: 'Tiempo de liquidación', legacy: 'D+2 a D+5 hábiles', coinpag: '1.8 segundos' },
        { dimension: 'Ventana operativa', legacy: 'Horario bancario', coinpag: '24/7 · 365 días' },
        { dimension: 'Costo total efectivo', legacy: '3,5% a 6,0%', coinpag: 'Spread B2B transparente' },
        { dimension: 'Split y conciliación', legacy: 'Manual en hojas', coinpag: '1 ID único + HMAC' },
        { dimension: 'Segregación por unidad', legacy: 'Cuenta única', coinpag: 'Billeteras KYC aisladas' },
      ],
    },
    solution: {
      index: '03. Solución y Ventaja',
      line1Prefix: 'Un solo contrato API ',
      line1Accent: 'desde PIX',
      line2: 'hasta tesorería en USDT.',
      description:
        'Reemplazamos integraciones fragmentadas con una capa orquestada de idempotencia nativa, conversión instantánea BRL/USDT y gobernanza por unidad de negocio.',
      wide: {
        title: 'Orquestación PIX ↔ USDT en tiempo real',
        body: 'Cada cobro PIX bloquea la cotización, convierte automáticamente a USDT y envía un webhook HMAC firmado en menos de 2 segundos, sin saldos duplicados.',
        tag: 'Core Engine · API REST + Webhooks HMAC',
      },
      cards: [
        {
          title: 'Billeteras KYC segregadas',
          body: 'Cuentas independientes por sucursal, marca o socio con permisos, límites y auditoría completa.',
        },
        {
          title: 'Split programable',
          body: 'Distribución automática de porcentajes y pisos sobre el valor liquidado desde el origen.',
        },
        {
          title: 'Compliance by design',
          body: 'Llaves idempotentes, estados canónicos, monitoreo KYT/AML y conciliación en un solo ID.',
        },
        {
          title: 'Integración en 7 días',
          body: 'Sandbox completo con llaves por equipo y documentación directa para equipos de ingeniería.',
        },
      ],
    },
    market: {
      index: '04. Oportunidad de Mercado',
      line1: 'El mayor riel instantáneo de LatAm',
      line2: 'conectado al USDT.',
      description:
        'Brasil combina adopción masiva de PIX con la mayor demanda empresarial de América Latina por liquidación en dólar digital (USDT) en comercio exterior, tecnología y plataformas.',
      tiers: [
        {
          code: 'TAM · Mercado Direccionable Total',
          value: 'US$ 4,8 Tri',
          label: 'Volumen anual PIX + flujos B2B LatAm',
          detail: 'Más de 160M de usuarios activos en PIX y crecimiento sostenido de liquidación digital.',
        },
        {
          code: 'SAM · Mercado Direccionable Útil',
          value: 'US$ 140 Bi',
          label: 'Liquidación B2B en stablecoins y cross-border',
          detail: 'Fintechs, importadores, SaaS, e-commerce internacional y operaciones multi-unidad.',
        },
        {
          code: 'SOM · Meta de Captura (36 meses)',
          value: 'US$ 1,2 Bi',
          label: 'TPV anualizado en clientes B2B recurrentes',
          detail: 'Enfoque en cuentas recurrentes de alto volumen con fuerte retención de API.',
        },
      ],
    },
    businessModel: {
      index: '05. Modelo de Negocio',
      line1: 'Ingresos recurrentes ligados',
      line2Accent: 'al volumen procesado.',
      description:
        'Monetización basada en spread transparente BRL/USDT, tarifa por evento PIX/split y licencias Enterprise para billeteras segregadas.',
      streams: [
        {
          num: '01',
          title: 'Spread FX BRL ↔ USDT',
          metric: '0,45% – 0,85% por conversión',
          body: 'Margen predecible en cada conversión instantánea, escalando junto con el TPV de cada empresa.',
        },
        {
          num: '02',
          title: 'Fee de Orquestación y Split',
          metric: 'Por evento PIX / Payout',
          body: 'Tarifa por transacción procesada, split multi-destino y liquidación on-chain programada.',
        },
        {
          num: '03',
          title: 'Licencia Infraestructura B2B',
          metric: 'Recurrencia mensual Enterprise',
          body: 'Billeteras KYC aisladas por unidad, SLA dedicado, webhooks de alto volumen y soporte directo.',
        },
      ],
      simulator: {
        title: 'Simulador de Escala y Unit Economics',
        subtitle: 'Selecciona un escenario de TPV mensual para proyectar ingresos (take rate base de 0,65%).',
        scenarioLabel: 'Volumen mensual procesado (TPV)',
        takeRateLabel: 'Take rate promedio',
        monthlyRevLabel: 'Ingresos mensuales',
        annualRunRateLabel: 'Run-rate anual (ARR)',
        grossMarginLabel: 'Margen bruto objetivo',
        disclaimer: 'Proyección ilustrativa basada en unit economics objetivo B2B (take rate neto de 0,65% y margen bruto del 74%).',
        scenarios: [
          { id: '25m', label: 'R$ 25M / mes', tpvMillions: 25 },
          { id: '100m', label: 'R$ 100M / mes', tpvMillions: 100 },
          { id: '300m', label: 'R$ 300M / mes', tpvMillions: 300 },
          { id: '750m', label: 'R$ 750M / mes', tpvMillions: 750 },
        ],
      },
    },
    traction: {
      index: '06. Ejecución y Roadmap',
      line1: 'Arquitectura diseñada para',
      line2Accent: 'escala institucional.',
      description:
        'Nuestra base tecnológica elimina cuellos de botella operativos desde el primer cliente y prepara la expansión regional en América Latina.',
      metrics: [
        { value: '0', suffix: '.', label: 'Saldos duplicados' },
        { value: '1.8', suffix: 's', label: 'Latencia PIX/USDT' },
        { value: '99.2', suffix: '%', label: 'Tasa de éxito' },
        { value: '7', suffix: 'd', label: 'Velocidad go-live' },
      ],
      roadmapTitle: 'Hitos de ejecución 2026 – 2027',
      milestones: [
        {
          period: 'Q1–Q2 2026',
          title: 'Core API PIX ↔ USDT y Sandbox Público',
          detail: 'Lanzamiento del contrato unificado, webhooks HMAC, split automático y primeras verticales B2B.',
          active: true,
        },
        {
          period: 'Q3 2026',
          title: 'Escala Comercial y Billeteras Multi-Entidad',
          detail: 'Expansión en fintechs, importadores y marketplaces con saldos aislados y consola de conciliación.',
        },
        {
          period: 'Q4 2026',
          title: 'Liquidez Institucional Directa y KYT Automático',
          detail: 'Expansión de margen bruto con mesas directas de liquidez y automatización regulatoria integral.',
        },
        {
          period: '2027',
          title: 'Corredores LatAm (MX · CO · AR → USDT)',
          detail: 'Replicación del motor instantáneo conectando rieles locales de América Latina bajo la misma API.',
        },
      ],
    },
    round: {
      index: '07. La Ronda y Uso de Fondos',
      line1: 'Socios estratégicos para',
      line2Accent: 'acelerar la infraestructura.',
      description:
        'Buscamos inversores con foco en fintech, pagos e infraestructura B2B para acelerar liquidez, compliance regulatorio y captación de cuentas enterprise en los próximos 18 meses.',
      highlights: [
        { label: 'Etapa', value: 'Seed · Ronda Abierta' },
        { label: 'Runway objetivo', value: '18 a 24 meses' },
        { label: 'Foco principal', value: 'TPV B2B + Liquidez + Licencias' },
      ],
      allocationTitle: 'Asignación planificada de capital',
      allocations: [
        {
          label: 'Ingeniería, API y Seguridad',
          pct: 40,
          detail: 'Alta disponibilidad, redundancia PIX/USDT y observabilidad en tiempo real.',
        },
        {
          label: 'Liquidez, Tesorería y Compliance',
          pct: 25,
          detail: 'Capital operativo para liquidación instantánea, KYC/KYT y estructura regulatoria.',
        },
        {
          label: 'Go-to-Market B2B y Alianzas',
          pct: 25,
          detail: 'Ventas consultivas enterprise, canales de distribución e integración asistida.',
        },
        {
          label: 'Operaciones y Expansión LatAm',
          pct: 10,
          detail: 'Estructura legal y preparación de nuevos corredores regionales.',
        },
      ],
      primaryCta: 'Solicitar Data Room y Call',
      secondaryCta: 'Explorar API y Docs',
    },
  },
};
