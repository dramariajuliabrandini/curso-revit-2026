// Mock data for Revit 2026 Course Platform

export const courseInfo = {
  title: "Aula 03 - Ferramenta Paredes no Revit 2026",
  professor: "Professor Leonardo",
  duration: "45 minutos",
  level: "Intermediário"
};

export const sections = [
  {
    id: 1,
    title: "Introdução",
    slug: "introducao",
    icon: "Home",
    description: "Visão geral da ferramenta Paredes no Revit 2026"
  },
  {
    id: 2,
    title: "Seleção de Família",
    slug: "selecao-familia",
    icon: "Layout",
    description: "Como selecionar e configurar famílias de parede na aba Arquitetura"
  },
  {
    id: 3,
    title: "Configurações de Parede",
    slug: "configuracoes",
    icon: "Settings",
    description: "Parâmetros, propriedades e configurações avançadas"
  },
  {
    id: 4,
    title: "Camadas da Parede",
    slug: "camadas",
    icon: "Layers",
    description: "Estrutura completa: chapisco, reboco, pintura e revestimentos"
  },
  {
    id: 5,
    title: "Tipos de Parede",
    slug: "tipos",
    icon: "Box",
    description: "Paredes curvas, retas, inclinadas e elevadas"
  },
  {
    id: 6,
    title: "Posicionamento",
    slug: "posicionamento",
    icon: "Move",
    description: "Posicionar paredes em eixos e configurar elevações"
  },
  {
    id: 7,
    title: "Visualizações",
    slug: "visualizacoes",
    icon: "Eye",
    description: "Visualizar paredes em planta baixa, 3D e outras vistas"
  },
  {
    id: 8,
    title: "Especificações Técnicas",
    slug: "especificacoes",
    icon: "FileText",
    description: "Tabela completa com detalhes técnicos das camadas"
  }
];

export const wallLayers = [
  {
    id: 1,
    layer: "Chapisco",
    thickness: "5 mm",
    material: "Argamassa de cimento e areia",
    function: "Preparação e aderência",
    color: "#8B7355"
  },
  {
    id: 2,
    layer: "Reboco",
    thickness: "20-25 mm",
    material: "Argamassa mista",
    function: "Regularização da superfície",
    color: "#A0826D"
  },
  {
    id: 3,
    layer: "Massa Corrida",
    thickness: "1-3 mm",
    material: "Massa acrílica ou PVA",
    function: "Acabamento fino",
    color: "#E8DCC4"
  },
  {
    id: 4,
    layer: "Tinta",
    thickness: "0.3-0.5 mm",
    material: "Tinta acrílica ou látex",
    function: "Acabamento e proteção",
    color: "#FFFFFF"
  },
  {
    id: 5,
    layer: "Bloco Cerâmico",
    thickness: "140 mm",
    material: "Cerâmica vazada",
    function: "Estrutura principal",
    color: "#C46B3B"
  },
  {
    id: 6,
    layer: "Revestimento Cerâmico",
    thickness: "8-10 mm",
    material: "Cerâmica esmaltada",
    function: "Acabamento em áreas molhadas",
    color: "#4A90E2"
  },
  {
    id: 7,
    layer: "Argamassa Colante",
    thickness: "5-8 mm",
    material: "Argamassa AC-II ou AC-III",
    function: "Fixação de revestimentos",
    color: "#9E9E9E"
  },
  {
    id: 8,
    layer: "Isolamento Térmico",
    thickness: "30-50 mm",
    material: "Lã de rocha ou EPS",
    function: "Isolamento térmico e acústico",
    color: "#FFD700"
  }
];

export const wallTypes = [
  {
    id: 1,
    type: "Parede Reta",
    description: "Parede padrão em linha reta, mais comum em projetos",
    steps: [
      "Selecione Wall na aba Architecture",
      "Escolha o tipo de parede desejado",
      "Clique no ponto inicial e final",
      "Pressione ESC para finalizar"
    ],
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5"
  },
  {
    id: 2,
    type: "Parede Curva",
    description: "Parede com formato curvo ou circular",
    steps: [
      "Selecione Wall na aba Architecture",
      "Clique em 'Start-End-Radius Arc' na barra de opções",
      "Defina o ponto inicial, final e o raio da curva",
      "Ajuste conforme necessário"
    ],
    image: "https://images.unsplash.com/photo-1721244653757-b76cc4679dfb"
  },
  {
    id: 3,
    type: "Parede Inclinada",
    description: "Parede com inclinação personalizada",
    steps: [
      "Crie uma parede reta primeiro",
      "Selecione a parede criada",
      "Na paleta Properties, encontre 'Cross-Section'",
      "Ajuste o ângulo de inclinação desejado"
    ],
    image: "https://images.pexels.com/photos/4458205/pexels-photo-4458205.jpeg"
  },
  {
    id: 4,
    type: "Parede Elevada",
    description: "Parede que não inicia no nível do piso",
    steps: [
      "Selecione Wall e crie a parede",
      "Em Properties, localize 'Base Offset'",
      "Defina a altura inicial da parede",
      "Ajuste 'Top Offset' se necessário"
    ],
    image: "https://images.unsplash.com/photo-1742415106160-594d07f6cc23"
  }
];

export const configurations = [
  {
    id: 1,
    title: "Propriedades da Instância",
    items: [
      { name: "Base Constraint", description: "Define o nível base da parede" },
      { name: "Base Offset", description: "Deslocamento a partir do nível base" },
      { name: "Top Constraint", description: "Define o nível superior da parede" },
      { name: "Unconnected Height", description: "Altura quando não conectada a um nível" },
      { name: "Location Line", description: "Linha de referência (centro, face externa/interna)" }
    ]
  },
  {
    id: 2,
    title: "Propriedades do Tipo",
    items: [
      { name: "Structure", description: "Composição das camadas da parede" },
      { name: "Width", description: "Espessura total da parede" },
      { name: "Function", description: "Função da parede (exterior, interior, fundação)" },
      { name: "Wrapping at Inserts", description: "Como as camadas envolvem aberturas" },
      { name: "Wrapping at Ends", description: "Comportamento nas extremidades" }
    ]
  },
  {
    id: 3,
    title: "Edição de Estrutura",
    items: [
      { name: "Layers", description: "Adicionar, remover ou reorganizar camadas" },
      { name: "Material", description: "Definir material para cada camada" },
      { name: "Thickness", description: "Espessura individual de cada camada" },
      { name: "Function", description: "Função estrutural de cada camada" },
      { name: "Variable", description: "Permitir variação de espessura" }
    ]
  }
];

export const visualizationModes = [
  {
    id: 1,
    mode: "Planta Baixa",
    description: "Vista superior mostrando corte horizontal das paredes",
    shortcut: "F3 ou VP",
    features: ["Espessura das paredes", "Posição relativa", "Aberturas"]
  },
  {
    id: 2,
    mode: "Vista 3D",
    description: "Visualização tridimensional completa",
    shortcut: "F7 ou 3D",
    features: ["Altura real", "Materiais aplicados", "Contexto espacial"]
  },
  {
    id: 3,
    mode: "Elevação",
    description: "Vista lateral mostrando altura e detalhes verticais",
    shortcut: "F5 ou EL",
    features: ["Altura da parede", "Níveis", "Conexões verticais"]
  },
  {
    id: 4,
    mode: "Corte",
    description: "Seção transversal mostrando camadas internas",
    shortcut: "F6 ou SC",
    features: ["Camadas detalhadas", "Espessuras", "Materiais internos"]
  }
];

export const stepByStepGuides = [
  {
    id: 1,
    title: "Como Criar uma Parede Básica",
    steps: [
      {
        number: 1,
        title: "Acesse a Aba Architecture",
        description: "Na ribbon superior, clique na aba 'Architecture'",
        image: "https://images.pexels.com/photos/3862379/pexels-photo-3862379.jpeg"
      },
      {
        number: 2,
        title: "Selecione Wall",
        description: "No painel Build, clique no botão 'Wall'",
        image: "https://images.pexels.com/photos/3913017/pexels-photo-3913017.jpeg"
      },
      {
        number: 3,
        title: "Escolha o Tipo",
        description: "No Type Selector, escolha o tipo de parede apropriado",
        image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc"
      },
      {
        number: 4,
        title: "Desenhe a Parede",
        description: "Clique para definir o início e fim da parede",
        image: "https://images.pexels.com/photos/13727724/pexels-photo-13727724.png"
      }
    ]
  },
  {
    id: 2,
    title: "Como Editar Camadas da Parede",
    steps: [
      {
        number: 1,
        title: "Selecione a Parede",
        description: "Clique na parede que deseja editar",
        image: "https://images.pexels.com/photos/36444550/pexels-photo-36444550.png"
      },
      {
        number: 2,
        title: "Acesse Properties",
        description: "Clique em 'Edit Type' na paleta Properties",
        image: "https://images.unsplash.com/photo-1742415106160-594d07f6cc23"
      },
      {
        number: 3,
        title: "Editar Estrutura",
        description: "Clique no botão 'Edit' ao lado de Structure",
        image: "https://images.unsplash.com/photo-1721244653757-b76cc4679dfb"
      },
      {
        number: 4,
        title: "Configurar Camadas",
        description: "Adicione, remova ou modifique as camadas conforme necessário",
        image: "https://images.unsplash.com/photo-1587582423116-ec07293f0395"
      }
    ]
  }
];

export const savingFamily = {
  title: "Como Salvar Elemento na Família",
  description: "Após criar e configurar sua parede personalizada, você pode salvá-la para uso futuro",
  steps: [
    {
      number: 1,
      action: "Selecione a parede configurada",
      details: "Clique na parede que você deseja salvar como novo tipo"
    },
    {
      number: 2,
      action: "Acesse Edit Type",
      details: "Na paleta Properties, clique em 'Edit Type'"
    },
    {
      number: 3,
      action: "Duplicate",
      details: "Clique em 'Duplicate' e dê um nome significativo"
    },
    {
      number: 4,
      action: "Configure todos os parâmetros",
      details: "Ajuste estrutura, materiais e propriedades conforme necessário"
    },
    {
      number: 5,
      action: "Aplique e salve o projeto",
      details: "Clique OK e salve o projeto para manter a família"
    }
  ],
  tips: [
    "Use nomes descritivos para facilitar identificação",
    "Organize em grupos por função (externa, interna, etc)",
    "Documente as especificações em um arquivo separado"
  ]
};

export const wallShortcuts = [
  {
    category: "Criação de Paredes",
    shortcuts: [
      { 
        shortcut: "WA", 
        bilingual: { pt: "Parede", en: "Wall" }
      },
      { 
        shortcut: "WA + Espaço", 
        bilingual: { pt: "Alternar tipo de parede", en: "Switch wall type" }
      },
      { 
        shortcut: "Tab", 
        bilingual: { pt: "Alternar linha de localização", en: "Switch location line" }
      },
      { 
        shortcut: "Esc", 
        bilingual: { pt: "Cancelar comando", en: "Cancel command" }
      }
    ]
  },
  {
    category: "Modificação de Paredes",
    shortcuts: [
      { 
        shortcut: "TR", 
        bilingual: { pt: "Aparar/Estender", en: "Trim/Extend" }
      },
      { 
        shortcut: "SL", 
        bilingual: { pt: "Dividir Elemento", en: "Split Element" }
      },
      { 
        shortcut: "AL", 
        bilingual: { pt: "Alinhar", en: "Align" }
      },
      { 
        shortcut: "MV", 
        bilingual: { pt: "Mover", en: "Move" }
      },
      { 
        shortcut: "CO", 
        bilingual: { pt: "Copiar", en: "Copy" }
      },
      { 
        shortcut: "MI", 
        bilingual: { pt: "Espelhar", en: "Mirror" }
      },
      { 
        shortcut: "RO", 
        bilingual: { pt: "Rotacionar", en: "Rotate" }
      },
      { 
        shortcut: "AR", 
        bilingual: { pt: "Matriz", en: "Array" }
      }
    ]
  },
  {
    category: "Propriedades e Edição",
    shortcuts: [
      { 
        shortcut: "Alt + E", 
        bilingual: { pt: "Editar Tipo", en: "Edit Type" }
      },
      { 
        shortcut: "PP", 
        bilingual: { pt: "Propriedades", en: "Properties" }
      },
      { 
        shortcut: "EP", 
        bilingual: { pt: "Editar Perfil", en: "Edit Profile" }
      },
      { 
        shortcut: "EJ", 
        bilingual: { pt: "Editar Junção", en: "Edit Join" }
      }
    ]
  },
  {
    category: "Visualização",
    shortcuts: [
      { 
        shortcut: "VG / VV", 
        bilingual: { pt: "Visibilidade/Gráficos", en: "Visibility/Graphics" }
      },
      { 
        shortcut: "TL", 
        bilingual: { pt: "Linhas Finas", en: "Thin Lines" }
      },
      { 
        shortcut: "HH", 
        bilingual: { pt: "Ocultar Elemento", en: "Hide Element" }
      },
      { 
        shortcut: "HR", 
        bilingual: { pt: "Revelar Elementos Ocultos", en: "Reveal Hidden Elements" }
      },
      { 
        shortcut: "WF", 
        bilingual: { pt: "Aramado", en: "Wireframe" }
      },
      { 
        shortcut: "HL", 
        bilingual: { pt: "Linha Oculta", en: "Hidden Line" }
      },
      { 
        shortcut: "SD", 
        bilingual: { pt: "Sombreado", en: "Shaded" }
      }
    ]
  },
  {
    category: "Navegação",
    shortcuts: [
      { 
        shortcut: "ZE / ZA", 
        bilingual: { pt: "Zoom Extender", en: "Zoom Extents" }
      },
      { 
        shortcut: "ZR", 
        bilingual: { pt: "Zoom Janela", en: "Zoom Window" }
      },
      { 
        shortcut: "ZF", 
        bilingual: { pt: "Zoom Tudo", en: "Zoom All" }
      },
      { 
        shortcut: "Shift + Roda", 
        bilingual: { pt: "Pan / Órbita", en: "Pan / Orbit" }
      }
    ]
  },
  {
    category: "Vistas",
    shortcuts: [
      { 
        shortcut: "F3 / VP", 
        bilingual: { pt: "Vista de Planta", en: "Floor Plan View" }
      },
      { 
        shortcut: "F5 / EL", 
        bilingual: { pt: "Vista de Elevação", en: "Elevation View" }
      },
      { 
        shortcut: "F6 / SC", 
        bilingual: { pt: "Vista de Corte", en: "Section View" }
      },
      { 
        shortcut: "F7 / 3D", 
        bilingual: { pt: "Vista 3D", en: "3D View" }
      }
    ]
  },
  {
    category: "Medição e Dimensionamento",
    shortcuts: [
      { 
        shortcut: "DI", 
        bilingual: { pt: "Cota/Dimensão", en: "Dimension" }
      },
      { 
        shortcut: "ME", 
        bilingual: { pt: "Medir", en: "Measure" }
      }
    ]
  },
  {
    category: "Seleção",
    shortcuts: [
      { 
        shortcut: "Ctrl + A", 
        bilingual: { pt: "Selecionar Tudo", en: "Select All" }
      },
      { 
        shortcut: "Shift + Clique", 
        bilingual: { pt: "Adicionar à Seleção", en: "Add to Selection" }
      },
      { 
        shortcut: "Ctrl + Clique", 
        bilingual: { pt: "Remover da Seleção", en: "Remove from Selection" }
      }
    ]
  }
];

export const attachDetachCommands = [
  {
    command: "Attach Top/Base",
    pt: "Ancorar Topo/Base",
    en: "Attach Top/Base",
    description: "Ancora o topo ou base da parede a um elemento (telhado, piso, etc.)",
    steps: [
      "Selecione a parede",
      "Modify | Walls > Attach Top/Base",
      "Clique no elemento de destino",
      "Parede se ajusta automaticamente"
    ]
  },
  {
    command: "Detach Top/Base",
    pt: "Desancorar Topo/Base",
    en: "Detach Top/Base",
    description: "Remove a ancoragem, retornando a parede ao estado original",
    steps: [
      "Selecione a parede ancorada",
      "Modify | Walls > Detach Top/Base",
      "Parede volta ao constraint original",
      "Ajuste manualmente se necessário"
    ]
  }
];
