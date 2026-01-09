# Especificação de Requisitos de Software (SRS) - Desânimo Diário

**Versão:** 1.0  
**Data:** 08/01/2026  
**Status:** Inicial

---

## 1. Introdução

### 1.1 Propósito
O objetivo deste documento é definir os requisitos funcionais e não-funcionais para o aplicativo móvel "Desânimo Diário". Este aplicativo tem como propósito principal servir como projeto de demonstração para o processo de publicação na Google Play Store, oferecendo uma experiência de entretenimento baseada em humor "desmotivacional".

### 1.2 Escopo do Produto
O "Desânimo Diário" é uma aplicação simples que exibe frases de cunho humorístico e pessimista. O sistema gerencia uma lista de frases pré-definidas, exibe-as aleatoriamente com temporização automática, permite navegação manual e compartilhamento em redes sociais (WhatsApp e Instagram) no formato de imagem gerada dinamicamente.

### 1.3 Definições e Acrônimos
- **Card**: Área visual onde a frase é exibida.
- **Histórico de Navegação**: Registro temporário das frases já visualizadas na sessão atual para permitir o retorno.
- **Fundo Pastel**: Cores de baixa saturação e alta luminosidade para garantir contraste com o texto.

---

## 2. Requisitos Funcionais (RF)

| ID | Descrição | Critérios de Aceitação | Prioridade |
|:---|:---|:---|:---|
| **RF001** | **Exibição de Frases** | O sistema deve exibir uma frase desmotivacional centralizada na tela ao iniciar. | Alta |
| **RF002** | **Avanço Automático** | O sistema deve avançar para uma nova frase automaticamente após um intervalo de tempo definido (padrão: 10 segundos). | Média |
| **RF003** | **Navegação Manual - Próximo** | O usuário deve poder avançar para a próxima frase deslizando o dedo da direita para a esquerda (swipe left) ou tocando na metade direita da tela. | Alta |
| **RF004** | **Navegação Manual - Anterior** | O usuário deve poder voltar para a frase anterior deslizando o dedo da esquerda para a direita (swipe right) ou tocando na metade esquerda da tela. | Alta |
| **RF005** | **Compartilhamento** | O sistema deve oferecer um botão ou ação para compartilhar a frase atual. | Alta |
| **RF006** | **Geração de Imagem para Compartilhamento** | Ao compartilhar, o sistema deve gerar uma imagem contendo o fundo colorido atual e a frase renderizada. | Alta |
| **RF007** | **Integração com Redes Sociais** | O compartilhamento deve suportar nativamente intents para WhatsApp e Instagram (Stories/Feed). | Alta |

---

## 3. Regras de Negócio (RN)

### RN01 - Aleatoriedade Controlada
- As frases devem ser selecionadas aleatoriamente de um banco de dados local (array em memória).
- **Exceção**: Ao usar a função "Voltar" (RF004), o sistema deve exibir a frase exata que foi mostrada anteriormente, não uma nova aleatória.

### RN02 - Gerenciamento de Histórico
- O sistema deve manter uma pilha (stack) ou lista das frases já exibidas na sessão atual para permitir a navegação "Voltar".
- Se o usuário voltar e depois avançar novamente, o sistema pode mostrar a frase que estava lá (histórico futuro) ou gerar uma nova aleatória (decisão de implementação: gerar nova aleatória ao avançar a partir do topo do histórico).

### RN03 - Estética Visual (Cores)
- Cada frase deve ser acompanhada de uma cor de fundo sólida.
- A cor deve ser gerada aleatoriamente a cada nova frase, mas deve pertencer a uma paleta de "tons pastel" para garantir legibilidade do texto (geralmente texto preto ou cinza escuro).
- A cor deve ser preservada ao navegar para trás (o histórico guarda par {frase, cor}).

### RN04 - Conteúdo
- As frases são fixas no código (hardcoded) ou em um arquivo JSON local. Não há backend remoto.
- Exemplos de frases:
    - "Nunca é tarde para começar a desistir."
    - "Quando tudo estiver mal, pode piorar."
    - "Comemore as pequenas derrotas."
    - "O não você já tem, busque a humilhação."

---

## 4. Requisitos Não-Funcionais (RNF)

| ID | Categoria | Descrição |
|:---|:---|:---|
| **RNF001** | **Desempenho** | A transição entre frases deve ser fluida (< 100ms de atraso perceptível). |
| **RNF002** | **Usabilidade** | A interface deve ser minimalista, sem menus complexos. O foco é 100% na frase. |
| **RNF003** | **Compatibilidade** | O app deve funcionar em Android (versão mínima 8.0) e iOS (versão mínima 13). |
| **RNF004** | **Offline** | O aplicativo deve funcionar totalmente offline, sem necessidade de internet (exceto para compartilhar). |
| **RNF005** | **Armazenamento** | O app deve ser leve (< 50MB) pois todos os assets são vetoriais ou texto. |

---

## 5. Fluxos de Usuário

### 5.1 Fluxo Principal (Consumo Passivo)
1. Usuário abre o app.
2. Sistema exibe Frase A com Cor A.
3. Usuário lê a frase.
4. Sistema aguarda X segundos.
5. Sistema transiciona para Frase B (Aleatória) com Cor B (Aleatória).
6. Ciclo se repete indefinidamente.

### 5.2 Fluxo de Interação (Navegação)
1. Usuário visualiza Frase B.
2. Usuário desliza para a direita (Voltar).
3. Sistema exibe Frase A com Cor A (recuperada do histórico).
4. Usuário desliza para a esquerda (Avançar).
5. Sistema exibe Frase C (Nova Aleatória) com Cor C.

### 5.3 Fluxo de Compartilhamento
1. Usuário visualiza Frase C.
2. Usuário toca no botão "Compartilhar".
3. Sistema gera um snapshot da visualização (Frase + Cor).
4. Sistema abre o modal nativo de compartilhamento do OS.
5. Usuário seleciona WhatsApp ou Instagram.
6. A imagem é enviada para o app externo.

---

## 6. Considerações Técnicas Preliminares

- **Stack**: React Native + Expo.
- **Estado**: Gerenciamento de estado local (React.useState ou Context) para manter o histórico e a frase atual.
- **ViewShot**: Utilizar biblioteca como `react-native-view-shot` para capturar a view como imagem para compartilhamento.
- **Gestures**: Utilizar `react-native-gesture-handler` para detecção precisa de swipes.
