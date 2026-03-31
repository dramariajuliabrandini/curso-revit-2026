# 🚀 Como Hospedar a Plataforma Revit 2026 no GitHub Pages

## Opção 1: Build de Produção (Recomendado - Mais Simples)

### Passo 1: Baixar os arquivos
Os arquivos compilados estão em `/app/frontend/build/`

### Passo 2: Criar repositório no GitHub
1. Acesse github.com e crie um novo repositório
2. Nome sugerido: `revit-2026-aula-paredes`
3. Marque como "Public"

### Passo 3: Fazer upload dos arquivos
```bash
# No seu computador, navegue até a pasta onde baixou o build
cd caminho/para/build

# Initialize git
git init
git add .
git commit -m "Plataforma Revit 2026 - Aula Paredes"

# Conectar ao GitHub
git remote add origin https://github.com/SEU-USUARIO/revit-2026-aula-paredes.git
git branch -M main
git push -u origin main
```

### Passo 4: Ativar GitHub Pages
1. No repositório, vá em Settings > Pages
2. Source: Deploy from a branch
3. Branch: `main` / folder: `/ (root)`
4. Clique em Save

Sua plataforma estará disponível em:
`https://SEU-USUARIO.github.io/revit-2026-aula-paredes/`

---

## Opção 2: Código-Fonte React Completo

Se você quer editar e personalizar a plataforma:

### Estrutura de Diretórios
```
revit-platform/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/ (shadcn components)
│   │   │   ├── Layout.jsx
│   │   │   ├── ImageUploader.jsx
│   │   │   └── ShortcutCard.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Introducao.jsx
│   │   │   ├── SelecaoFamilia.jsx
│   │   │   ├── Configuracoes.jsx
│   │   │   ├── Camadas.jsx
│   │   │   ├── Tipos.jsx
│   │   │   ├── Posicionamento.jsx
│   │   │   ├── Visualizacoes.jsx
│   │   │   └── Especificacoes.jsx
│   │   ├── data/
│   │   │   └── mock.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.css
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

### Para Desenvolver Localmente
```bash
cd frontend
yarn install
yarn start
```

### Para Fazer Build
```bash
yarn build
# Os arquivos estarão em build/
```

---

## 📁 Arquivos de Imagens

As imagens estão referenciadas via URLs externas (Unsplash/Pexels).
Para uso 100% offline, você precisa:

1. Baixar todas as imagens das URLs listadas em `mock.js`
2. Salvar em `public/images/`
3. Atualizar as URLs em `src/data/mock.js`

### URLs das Imagens Atuais:
- https://images.pexels.com/photos/3862379/pexels-photo-3862379.jpeg
- https://images.pexels.com/photos/3913017/pexels-photo-3913017.jpeg
- https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc
- https://images.pexels.com/photos/13727724/pexels-photo-13727724.png
- https://images.pexels.com/photos/36444550/pexels-photo-36444550.png
- https://images.unsplash.com/photo-1742415106160-594d07f6cc23
- https://images.unsplash.com/photo-1721244653757-b76cc4679dfb
- https://images.pexels.com/photos/4458205/pexels-photo-4458205.jpeg
- https://images.unsplash.com/photo-1541888946425-d81bb19240f5
- https://images.unsplash.com/photo-1587582423116-ec07293f0395

---

## 🔧 Personalização

### Alterar Cores SENAI SP
Edite `tailwind.config.js`:
```javascript
colors: {
  'revit-blue': '#003DA5',      // Altere aqui
  'revit-blue-dark': '#002A73',
  'revit-orange': '#FF6B00',
  'revit-orange-dark': '#CC5500',
}
```

### Adicionar Novo Módulo
1. Crie novo arquivo em `src/pages/NomeModulo.jsx`
2. Adicione rota em `src/App.js`
3. Adicione entrada em `src/data/mock.js` no array `sections`

---

## 📱 Suporte Mobile

A plataforma é totalmente responsiva e funciona em:
- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1919px)
- ✅ Mobile (320px - 767px)

---

## 🆘 Resolução de Problemas

### GitHub Pages não carrega corretamente
Adicione em `package.json`:
```json
"homepage": "https://SEU-USUARIO.github.io/revit-2026-aula-paredes"
```

Depois rode: `yarn build` novamente

### Imagens não aparecem
Certifique-se de que as imagens estão no diretório `public/images/` 
e as URLs em `mock.js` estão corretas.

---

## 📞 Suporte

Para mais informações sobre hospedagem no GitHub Pages:
https://docs.github.com/pt/pages
