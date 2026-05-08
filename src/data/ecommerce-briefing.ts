export type BriefingFieldType = "textarea" | "text" | "select";

export type BriefingSelectOption = { value: string; label: string };

export type BriefingField = {
  id: string;
  label: string;
  hint?: string;
  type?: BriefingFieldType;
  rows?: number;
  placeholder?: string;
  options?: BriefingSelectOption[];
};

export type BriefingSection = {
  id: string;
  title: string;
  intro?: string;
  fields: BriefingField[];
};

export const ECOMMERCE_BRIEFING_STORAGE_KEY = "briefing-site-ecommerce-v1";

export const ecommerceBriefingSections: BriefingSection[] = [
  {
    id: "projeto-contato",
    title: "1. Projeto e contato",
    intro:
      "Quem está no projeto e como falar sobre decisões urgentes durante o trabalho.",
    fields: [
      {
        id: "empresa-marca",
        label: "Empresa ou marca",
        hint: "Nome que aparecerá na loja.",
        rows: 2,
      },
      {
        id: "responsavel-nome",
        label: "Nome do responsável principal",
        rows: 1,
      },
      {
        id: "contatos",
        label: "E-mails, telefone e Slack/WhatsApp para o dia a dia",
        rows: 3,
      },
      {
        id: "outros-envolvidos",
        label: "Outras pessoas que devem revisar ou aprovar",
        hint: "Nomes e papéis (marketing, financeiro, sócio etc.).",
        rows: 3,
      },
    ],
  },
  {
    id: "negocio",
    title: "2. Negócio e objetivos",
    intro:
      "Contexto estratégico da loja: o que ela existe para fazer e como medir sucesso.",
    fields: [
      {
        id: "modelo-negocio",
        label: "Modelo da operação",
        hint: "B2C, B2B, catálogo sem checkout, pré-vendas, apenas marketplace etc.",
        type: "textarea",
        rows: 4,
      },
      {
        id: "objetivos-6-12-meses",
        label: "Objetivos nos próximos 6–12 meses",
        hint: "Ex.: faturamento, margem, ticket, lançamentos, captação de leads.",
        rows: 5,
      },
      {
        id: "kpi-sucesso",
        label: "KPIs de sucesso para você",
        hint: "O que vai indicar que o projeto valeu a pena.",
        rows: 4,
      },
      {
        id: "metricas-existentes",
        label: "Dados ou ferramentas que já usa",
        hint: "CRM, ERP, relatórios, planilhas, meta de ROAS.",
        rows: 3,
      },
    ],
  },
  {
    id: "publico-concorrencia",
    title: "3. Público e concorrência",
    fields: [
      {
        id: "persona-cliente",
        label: "Perfil do cliente ideal",
        hint: "Idade, região, rotina, o que valoriza na compra, objeções comuns.",
        rows: 6,
      },
      {
        id: "dores-resultados",
        label: "Problemas que seus produtos resolvem e resultado prometido",
        rows: 4,
      },
      {
        id: "concorrentes",
        label: "Concorrentes (links ou nomes) e observações",
        hint: "O que copiar conscientemente vs. o que evitar.",
        rows: 5,
      },
      {
        id: "referencias-sites",
        label: "Sites ou lojas referência visual ou de UX (não precisam ser do mesmo ramo)",
        rows: 3,
      },
    ],
  },
  {
    id: "marca",
    title: "4. Identidade visual e tom de comunicação",
    fields: [
      {
        id: "logo-arquivos",
        label: "Logo e materiais de marca já existentes",
        hint: "Onde está o pacote (.svg/.ai), cores oficiais, fontes liberadas.",
        rows: 3,
      },
      {
        id: "manual-marca",
        label: "Existe manual de marca? O que já está decidido?",
        rows: 3,
      },
      {
        id: "tom-voz",
        label: "Tom de voz (formal, jovem, técnico, premium, popular…)",
        rows: 3,
      },
      {
        id: "imagens-marca",
        label: "Banco de imagens, foto de produto, vídeos, ilustrações",
        hint: "Quem fotografa, padrões de fundo, lifestyle permitido.",
        rows: 3,
      },
    ],
  },
  {
    id: "catalogo",
    title: "5. Catálogo e produtos",
    fields: [
      {
        id: "faixa-skus",
        label: "Quantidade aproximada de SKUs no lançamento e em seguida",
        rows: 2,
      },
      {
        id: "estrutura-categorias",
        label: "Categorias e subcategorias (hierarquia desejada)",
        rows: 5,
      },
      {
        id: "ficha-produto",
        label: "O que cada ficha deve ter?",
        hint: "Campos obrigatórios: SKU, vídeo, fichas técnicas, compatibilidades, garantia específica…",
        rows: 5,
      },
      {
        id: "variacoes",
        label: "Variações e regras",
        hint: "Tamanho, cor, voltagem; combinações inválidas; grade de B2B.",
        rows: 4,
      },
      {
        id: "cadastro-produtos",
        label: "Quem cadastra produtos e com que frequência após o go-live?",
        rows: 3,
      },
      {
        id: "produtos-restritos",
        label: "Produtos com restrição (idade, CEP, receita, CNPJ, apenas logado…)",
        rows: 3,
      },
      {
        id: "digitais-assinatura",
        label: "Há produtos digitais, licenças ou assinaturas?",
        rows: 2,
      },
    ],
  },
  {
    id: "precos-promos",
    title: "6. Preços, impostos e promoções",
    fields: [
      {
        id: "politica-preco",
        label: "Como você quer mostrar preço (à vista, PIX, parcelado, B2B com tabela)?",
        rows: 4,
      },
      {
        id: "impostos",
        label: "Impostos e notas fiscais na jornada (B2B com ST, substituição tributária, etc.)",
        rows: 4,
      },
      {
        id: "cupons-campanhas",
        label: "Cupons, primeira compra, combos, frete grátis acima de X, cashback",
        rows: 4,
      },
      {
        id: "sazonalidades",
        label: "Campanhas sazonais que já faz ou planeja",
        rows: 2,
      },
    ],
  },
  {
    id: "estoque",
    title: "7. Estoque e operações pós-compra",
    fields: [
      {
        id: "depositos",
        label: "Depósitos únicos ou múltiplos",
        hint: "Regras de expedição quando um item está em outro CD.",
        rows: 3,
      },
      {
        id: "estoque-integracao",
        label: "Integração de estoque (ERP, planilha, manual). Nome do sistema se houver",
        rows: 3,
      },
      {
        id: "venda-sem-estoque",
        label: "Permitir venda sem estoque, pré-venda ou lead time declarado?",
        rows: 3,
      },
      {
        id: "trocas-devolucoes",
        label: "Política de troca, devolução e garantia (prazos, quem paga frete)",
        rows: 5,
      },
    ],
  },
  {
    id: "ux-compra",
    title: "8. Jornada de compra (UX)",
    fields: [
      {
        id: "fluxo-checkout",
        label: "Fluxo preferido no checkout",
        hint: "Uma página, etapas, campos obrigatórios, CPF na nota, observações.",
        rows: 4,
      },
      {
        id: "login-obrigatorio",
        label: "Compra como visitante está ok? Lista de desejos, reordenar com um clique?",
        rows: 3,
      },
      {
        id: "idiomas-moedas",
        label: "Idiomas, moeda, venda para exterior",
        rows: 2,
      },
      {
        id: "regras-peculiares",
        label: "Regras de negócio específicas no carrinho (mínimos, apenas pack, só CNPJ…)",
        rows: 4,
      },
    ],
  },
  {
    id: "conta-cliente",
    title: "9. Conta do cliente (área logada)",
    fields: [
      {
        id: "dados-conta",
        label: "Dados do cadastro: obrigatórios vs. opcionais",
        rows: 3,
      },
      {
        id: "area-logada-conteudo",
        label: "O que deve existir na área logada (pedidos, rastreamento, B2B, listas)",
        rows: 4,
      },
    ],
  },
  {
    id: "pagamentos",
    title: "10. Pagamentos",
    fields: [
      {
        id: "gateway-preferencia",
        label: "Gateway ou adquirente preferido, se houver",
        hint: "Ou deixe em aberto para recomendação.",
        rows: 2,
      },
      {
        id: "formas-pagamento",
        label: "Formas desejadas (cartão, Pix, boleto, carteira, parcelado, juros)",
        rows: 4,
      },
      {
        id: "antifraude",
        label: "Expectativa sobre antifraude e chargeback",
        rows: 2,
      },
    ],
  },
  {
    id: "frete",
    title: "11. Frete e logística",
    fields: [
      {
        id: "modalidades",
        label: "Modalidades: Correios, transportadoras, tabela fixa, frete grátis, retirada na loja, entrega local",
        rows: 5,
      },
      {
        id: "calculo-frete",
        label: "Como o frete deve ser calculado (CEP, cubagem, peso, regras por categoria)",
        rows: 4,
      },
      {
        id: "embalagem",
        label: "Dimensões e peso padrão para cotação, kit de embalagem",
        rows: 3,
      },
    ],
  },
  {
    id: "fiscal-juridico",
    title: "12. Fiscal e jurídico",
    fields: [
      {
        id: "nfe",
        label: "Emissão de NF-e / NFC-e: como é hoje e integrações desejadas",
        rows: 4,
      },
      {
        id: "textos-legais",
        label: "Quem redige política de privacidade (LGPD), termos de uso e políticas de troca publicadas na loja?",
        rows: 3,
      },
      {
        id: "regras-setor",
        label: "Obrigações do setor (ANVISA, Inmetro, alcóol, cosméticos, etc.) relevantes ao site?",
        rows: 3,
      },
    ],
  },
  {
    id: "conteudo-institutional",
    title: "13. Conteúdo e páginas institucionais",
    fields: [
      {
        id: "home-blocos",
        label: "Blocos da home prioritários (banner, vitrines, depoimentos, blog, institucional)",
        rows: 4,
      },
      {
        id: "paginas-extras",
        label: "Páginas necessárias: sobre, FAQ, como comprar, contato, trabalhe conosco, lojas físicas…",
        rows: 5,
      },
      {
        id: "copy-quem-escreve",
        label: "Quem escreve textos finais? Vocês entregam rascunho ou copywriting está no escopo?",
        rows: 3,
      },
    ],
  },
  {
    id: "seo-marketing",
    title: "14. SEO, analytics e mídia",
    fields: [
      {
        id: "dominio",
        label: "Domínio definido ou em definição; DNS gerenciado por quem?",
        rows: 2,
      },
      {
        id: "tags-analytics",
        label: "Pixel Meta, Google Ads, GA4, GTM — o que já existe e permissões",
        rows: 3,
      },
      {
        id: "seo-prioridades",
        label: "Palavras-chave prioritárias, concorrência orgânica, blog sim/não",
        rows: 4,
      },
    ],
  },
  {
    id: "integracoes",
    title: "15. Integrações",
    fields: [
      {
        id: "integracoes-lista",
        label: "Integrações obrigatórias ou desejadas",
        hint: "ERP, CRM, BI, email marketing (RD Station, HubSpot), Omnichannel, marketplaces.",
        rows: 6,
      },
      {
        id: "webhooks-apis",
        label: "APIs internas ou de parceiros que já usam ou precisam manter compatibilidade",
        rows: 3,
      },
    ],
  },
  {
    id: "admin",
    title: "16. Administração da loja",
    fields: [
      {
        id: "usuarios-operacao",
        label: "Quem atualiza produto, pedido e conteúdo? Precisa de níveis de permissão?",
        rows: 3,
      },
      {
        id: "relatorios",
        label: "Relatórios e exportações esperados",
        rows: 3,
      },
    ],
  },
  {
    id: "infra",
    title: "17. Infraestrutura e acessos",
    fields: [
      {
        id: "hospedagem",
        label: "Hospedagem preferida ou aberta à sugestão (Vercel, AWS etc.)",
        rows: 2,
      },
      {
        id: "acessos-terceiros",
        label: "Acessos que você pode criar quando necessário",
        hint: "Domínio, DNS, contas ads, servidor de email transacional.",
        rows: 3,
      },
    ],
  },
  {
    id: "prazo-pos",
    title: "18. Prazos e suporte",
    fields: [
      {
        id: "data-importante",
        label: "Datas críticas (lançamento, campanha, feira)",
        rows: 2,
      },
      {
        id: "conteudo-pronto",
        label: "Quando texto, marca e dados de produtos estarão prontos para subir?",
        rows: 2,
      },
      {
        id: "pos-go-live",
        label: "O que espera após o go-live (bugs, evoluções, SLA, pacote mensal)",
        rows: 4,
      },
      {
        id: "informacoes-faltantes",
        label: "O que você ainda não sabe responder e quer ajuda para decidir?",
        rows: 4,
      },
    ],
  },
];
