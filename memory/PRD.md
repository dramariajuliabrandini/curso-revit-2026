# PRD - Plataforma Educacional Revit 2026

## Informações do Projeto
**Data de Criação:** 30/01/2026  
**Última Atualização:** 30/01/2026  
**Projeto:** Aula 03 - Ferramenta Paredes no Revit 2026  
**Professor:** Leonardo  
**Plataforma:** SENAI SP

## Problem Statement Original
Criar uma plataforma de ensino didática e completa sobre a ferramenta paredes no Revit 2026, incluindo:
- Seleção da família na aba arquitetura
- Configurações de paredes e extração de informações
- Todas as camadas das paredes (chapisco, reboco, pintura, revestimentos)
- Cores diferentes para cada parte da parede
- Paredes curvas, retas, inclinadas e fora do chão
- Posicionamento das paredes dentro dos eixos
- Configurar paredes nas elevações (passando ou ancorando)
- Visualizar as paredes em janelas diferentes no Revit (planta baixa, 3D e outros)
- Tabela com visual bonito e moderno dos detalhes técnicos das camadas
- Imagens de passo a passo de cada configuração e parametrização
- Como salvar elemento criado na família

## User Personas
1. **Alunos de Revit - Nível Intermediário**
   - Objetivo: Dominar ferramenta de paredes no Revit 2026
   - Necessidade: Material didático visual e passo a passo claro
   
2. **Professor Leonardo**
   - Objetivo: Ensinar de forma eficiente e engajante
   - Necessidade: Plataforma organizada com navegação intuitiva

## Arquitetura Implementada
**Tipo:** Frontend-only (Multi-página com React Router)
**Stack:**
- React 19.0.0
- React Router DOM 7.5.1
- Tailwind CSS 3.4.17
- Shadcn/UI Components
- Lucide React (ícones)

**Design System:**
- Cores: SENAI SP (Azul #003DA5, Laranja #FF6B00)
- Fonte: Inter (Google Fonts)
- Estilo: Moderno inspirado em Revit 2026

## Core Requirements

### Funcionalidades Principais
1. ✅ Página inicial com apresentação do curso
2. ✅ Navegação multi-página com sidebar
3. ✅ 8 módulos educacionais completos
4. ✅ Conteúdo didático com imagens ilustrativas
5. ✅ Tabelas técnicas de especificações
6. ✅ Passo a passo visual para cada conceito
7. ✅ Design responsivo

### Módulos Implementados
1. **Introdução** - Visão geral da ferramenta
2. **Seleção de Família** - Como selecionar famílias de parede
3. **Configurações** - Parâmetros e propriedades
4. **Camadas da Parede** - Estrutura completa com visualização
5. **Tipos de Parede** - Curvas, retas, inclinadas, elevadas
6. **Posicionamento** - Eixos, grids e elevações
7. **Visualizações** - Modos de visualização no Revit
8. **Especificações Técnicas** - Tabelas e referências NBR

## What's Been Implemented (30/01/2026)

### Atualização: Upload de Imagens e Atalhos (30/01/2026)
- ✅ **ImageUploader Component** - Permite substituir imagens por prints reais do Revit
- ✅ **Nomenclatura Bilíngue** - Todas as ferramentas em Português e Inglês lado a lado
- ✅ **Atalhos em Todas as Páginas** - Teclas de atalho integradas em cada módulo
- ✅ **Tabela Completa de Atalhos** - 8 categorias com 40+ atalhos específicos para paredes
- ✅ **ShortcutCard Component** - Componente reutilizável para exibir atalhos

### Frontend Components
- ✅ `/src/pages/Home.jsx` - Landing page com hero e grid de módulos
- ✅ `/src/components/Layout.jsx` - Layout com header e sidebar navegável
- ✅ `/src/pages/Introducao.jsx` - Módulo 01
- ✅ `/src/pages/SelecaoFamilia.jsx` - Módulo 02
- ✅ `/src/pages/Configuracoes.jsx` - Módulo 03
- ✅ `/src/pages/Camadas.jsx` - Módulo 04 com visualização de camadas
- ✅ `/src/pages/Tipos.jsx` - Módulo 05 com comparativo
- ✅ `/src/pages/Posicionamento.jsx` - Módulo 06
- ✅ `/src/pages/Visualizacoes.jsx` - Módulo 07 com atalhos de navegação
- ✅ `/src/pages/Especificacoes.jsx` - Módulo 08 com tabela completa de atalhos
- ✅ `/src/components/ImageUploader.jsx` - Upload de imagens com preview
- ✅ `/src/components/ShortcutCard.jsx` - Exibição de atalhos bilíngues

### Funcionalidades Adicionadas
- ✅ `/src/data/mock.js` - Todos os dados estruturados:
  - Informações do curso
  - 8 seções navegáveis
  - 8 camadas de parede detalhadas
  - 4 tipos de parede com tutoriais
  - Configurações e propriedades
  - 4 modos de visualização
  - Guias passo a passo
  - Informações para salvar família
  - 40+ atalhos organizados em 8 categorias
  - Comandos Attach/Detach bilíngues

### Styling
- ✅ Cores SENAI SP integradas no Tailwind
- ✅ Fonte Inter do Google Fonts
- ✅ Design moderno com cards, gradientes e sombras
- ✅ Animações e transições suaves
- ✅ Ícones Lucide React
- ✅ Componentes Shadcn/UI

### Assets
- ✅ 10 imagens ilustrativas selecionadas via vision_expert_agent
- ✅ Imagens de arquitetura, interface Revit, blueprints e construção
- ✅ Todas as imagens podem ser substituídas pelo usuário
- ✅ Guia de instruções criado: `/app/memory/COMO_SUBSTITUIR_IMAGENS.md`

## Backlog Priorizado

### P0 - Não Aplicável (MVP Completo)
Frontend-only conforme solicitação do usuário

### P1 - Melhorias Futuras
- [ ] Exportar tabela de atalhos em PDF
- [ ] Salvar imagens customizadas no servidor (requer backend)
- [ ] Adicionar mais animações nas transições
- [ ] Implementar modo escuro
- [ ] Adicionar busca de conteúdo e atalhos
- [ ] Sistema de favoritos (localStorage)
- [ ] Progress tracker visual

### P2 - Funcionalidades Adicionais
- [ ] Quiz ao final de cada módulo
- [ ] Certificado de conclusão para impressão
- [ ] Comentários/anotações pessoais
- [ ] Versão para impressão (PDF)
- [ ] Integração com backend para tracking de progresso

## Next Tasks
1. ✅ Implementar upload de imagens
2. ✅ Adicionar atalhos em todas as páginas
3. ✅ Criar tabela completa de atalhos
4. ✅ Nomenclatura bilíngue (PT/EN)
5. Usuário testar a plataforma com prints reais
6. Feedback e ajustes conforme necessário
7. Considerar extensão para outras aulas (Aula 04: Portas e Janelas)

## Technical Notes
- Build produção: Compilado com sucesso (239.94 kB gzip)
- Linting: Todos os arquivos passaram sem erros
- Imagens: Suporte a upload com localStorage
- Navegação: React Router com 9 rotas
- Responsividade: Mobile-first design com Tailwind
- Atalhos: 40+ shortcuts organizados por categoria
- Bilingual: PT/EN em todas as ferramentas e comandos
