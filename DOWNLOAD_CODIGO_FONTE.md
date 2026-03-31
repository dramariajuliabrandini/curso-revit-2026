# 📦 DOWNLOAD DO CÓDIGO-FONTE COMPLETO

## Arquivo Compactado Pronto para Download

O código-fonte completo está disponível em:
**`/tmp/revit-2026-codigo-completo.tar.gz`**

## Como Usar

### 1. Extrair o Arquivo
```bash
tar -xzf revit-2026-codigo-completo.tar.gz
cd frontend
```

### 2. Instalar Dependências
```bash
# Se você tem yarn instalado (recomendado)
yarn install

# OU se você usa npm
npm install
```

### 3. Executar Localmente
```bash
yarn start
# OU
npm start
```

O site abrirá em `http://localhost:3000`

### 4. Fazer Build para Produção
```bash
yarn build
# OU
npm run build
```

Os arquivos finais estarão em `build/`

---

## Lista Completa de Arquivos Incluídos

### 📁 Raiz
- `package.json` - Dependências do projeto
- `craco.config.js` - Configuração do build
- `tailwind.config.js` - Configuração do Tailwind CSS

### 📁 public/
- `index.html` - HTML base

### 📁 src/
- `index.js` - Ponto de entrada React
- `App.js` - Componente principal
- `index.css` - Estilos globais (Tailwind)
- `App.css` - Estilos específicos

### 📁 src/data/
- `mock.js` - TODOS os dados da plataforma (567 linhas)
  * Informações do curso
  * 8 módulos
  * 8 camadas de parede
  * 4 tipos de parede
  * 40+ atalhos
  * Configurações
  * Guias passo a passo

### 📁 src/components/
- `Layout.jsx` - Layout com sidebar e header
- `ImageUploader.jsx` - Upload de imagens
- `ShortcutCard.jsx` - Cartões de atalhos

### 📁 src/components/ui/ (30 arquivos Shadcn)
- `button.jsx`
- `card.jsx`
- `input.jsx`
- `label.jsx`
- `dialog.jsx`
- `dropdown-menu.jsx`
- `tabs.jsx`
- `accordion.jsx`
- `alert.jsx`
- `avatar.jsx`
- `badge.jsx`
- `checkbox.jsx`
- `popover.jsx`
- `select.jsx`
- `separator.jsx`
- `slider.jsx`
- `switch.jsx`
- `toast.jsx`
- `toaster.jsx`
- `tooltip.jsx`
- ...e mais

### 📁 src/pages/
- `Home.jsx` (265 linhas) - Página inicial
- `Introducao.jsx` (194 linhas) - Módulo 01
- `SelecaoFamilia.jsx` (222 linhas) - Módulo 02
- `Configuracoes.jsx` (245 linhas) - Módulo 03
- `Camadas.jsx` (298 linhas) - Módulo 04
- `Tipos.jsx` (327 linhas) - Módulo 05
- `Posicionamento.jsx` (356 linhas) - Módulo 06
- `Visualizacoes.jsx` (290 linhas) - Módulo 07
- `Especificacoes.jsx` (425 linhas) - Módulo 08

**TOTAL: ~4,500 linhas de código**

---

## URLs das Imagens Utilizadas

Baixe estas imagens para uso offline:

```
1. https://images.pexels.com/photos/3862379/pexels-photo-3862379.jpeg
2. https://images.pexels.com/photos/3913017/pexels-photo-3913017.jpeg
3. https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc
4. https://images.pexels.com/photos/13727724/pexels-photo-13727724.png
5. https://images.pexels.com/photos/36444550/pexels-photo-36444550.png
6. https://images.unsplash.com/photo-1742415106160-594d07f6cc23
7. https://images.unsplash.com/photo-1721244653757-b76cc4679dfb
8. https://images.pexels.com/photos/4458205/pexels-photo-4458205.jpeg
9. https://images.unsplash.com/photo-1541888946425-d81bb19240f5
10. https://images.unsplash.com/photo-1587582423116-ec07293f0395
```

Salve-as em `public/images/` e atualize os caminhos em `src/data/mock.js`

---

## Hospedagem no GitHub Pages

### Opção A: Build Completo (Mais Simples)
```bash
# 1. Fazer build
yarn build

# 2. Subir apenas a pasta build/ para o GitHub
cd build
git init
git add .
git commit -m "Deploy Revit Platform"
git remote add origin https://github.com/SEU-USUARIO/revit-paredes.git
git push -u origin main

# 3. Ativar GitHub Pages no repositório
```

### Opção B: Código-Fonte Completo
```bash
# 1. Subir tudo para o GitHub
git init
git add .
git commit -m "Initial commit - Revit 2026 Platform"
git remote add origin https://github.com/SEU-USUARIO/revit-paredes.git
git push -u origin main

# 2. Usar GitHub Actions para deploy automático
# (criar arquivo .github/workflows/deploy.yml)
```

---

## Personalizações Comuns

### Alterar Nome do Professor
Em `src/data/mock.js`, linha 5:
```javascript
professor: "Seu Nome Aqui"
```

### Alterar Cores SENAI
Em `tailwind.config.js`, linhas 16-19:
```javascript
'revit-blue': '#003DA5',
'revit-orange': '#FF6B00',
```

### Adicionar Novo Módulo
1. Criar `src/pages/NovoModulo.jsx`
2. Adicionar rota em `src/App.js`
3. Adicionar entrada em `src/data/mock.js` no array `sections`

---

## Suporte

Documentação React: https://react.dev
Documentação Tailwind: https://tailwindcss.com
Shadcn/ui: https://ui.shadcn.com

