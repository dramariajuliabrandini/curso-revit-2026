# Como Substituir as Imagens por Prints Reais do Revit

## Funcionalidade de Upload de Imagens

Implementamos um componente **ImageUploader** que permite substituir as imagens ilustrativas por seus prints reais do Revit de forma simples e intuitiva.

## Como Usar

### Passo 1: Navegue até a página desejada
Acesse qualquer um dos 8 módulos da plataforma.

### Passo 2: Passe o mouse sobre a imagem
Ao passar o mouse sobre qualquer imagem da plataforma, você verá:
- Um overlay escuro semi-transparente
- Um botão laranja "Substituir Print"
- Um indicador "Passe o mouse para substituir"

### Passo 3: Clique em "Substituir Print"
Clique no botão laranja para abrir o seletor de arquivos do seu computador.

### Passo 4: Selecione seu print
- Escolha a imagem do Revit que você deseja usar
- Formatos aceitos: JPG, PNG, WebP, HEIC, HEIF
- A imagem será carregada instantaneamente

### Passo 5: Restaurar (opcional)
Se quiser voltar à imagem original, passe o mouse novamente e clique em "Restaurar".

## Locais com Upload de Imagem

As seguintes páginas possuem imagens substituíveis:

### Introdução
- Modelo 3D do Revit (hero section)
- Interface do Revit mostrando aba Architecture

### Seleção de Família
- 4 imagens do passo a passo de seleção

### Camadas da Parede  
- 4 imagens do processo de edição de camadas

### Tipos de Parede
- 4 imagens mostrando diferentes tipos de parede

### Posicionamento
- Blueprint arquitetônico (hero section)

### Visualizações
- 2 imagens de diferentes modos de visualização

## Notas Técnicas

- As imagens são armazenadas em **localStorage** do navegador
- As alterações são **mantidas entre sessões** no mesmo navegador
- Para limpar todas as alterações, use a função "Restaurar" em cada imagem
- As imagens são convertidas para Base64 para armazenamento local

## Dicas para Melhores Resultados

1. **Capture em alta resolução:** Use prints em boa qualidade do Revit
2. **Siga o contexto:** Substitua por imagens que correspondam ao conteúdo da seção
3. **Mantenha proporções:** As imagens serão ajustadas automaticamente, mas manter proporções similares melhora o resultado
4. **Organize seus prints:** Prepare todos os prints antes de começar a substituição

