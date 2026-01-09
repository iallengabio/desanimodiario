Vou implementar o aplicativo "Desânimo Diário" seguindo rigorosamente a arquitetura **MVVM Sofisticado** definida nas regras do projeto.

Abaixo está o plano detalhado de execução:

### 1. Preparação do Ambiente
- **Instalar dependências faltantes**:
  - `expo-sharing`: Para funcionalidade de compartilhamento nativo.
  - `react-native-view-shot`: Para capturar a tela como imagem.

### 2. Estruturação do Projeto (MVVM)
Criarei a estrutura de pastas completa dentro de `src/` conforme o padrão arquitetural:
- `src/model/` (Entidades e Interfaces)
- `src/infra/` (Implementações concretas)
- `src/usecase/` (Regras de negócio)
- `src/viewmodel/` (Gerenciamento de estado)
- `src/view/` (Componentes e Telas)
- `src/di/` (Injeção de Dependências)

### 3. Implementação por Camadas

#### **Camada de Domínio (Model)**
- Criar entidade `Quote` (texto e cor de fundo).
- Definir interfaces:
  - `IQuoteRepository`: Contrato para obter frases.
  - `IShareService`: Contrato para o serviço de compartilhamento.

#### **Camada de Infraestrutura (Infra)**
- `InMemoryQuoteRepository`: Implementação contendo o banco de dados local de frases "desmotivacionais" e lógica de cores pastel.
- `ExpoShareService`: Implementação concreta usando `expo-sharing` e `react-native-view-shot`.

#### **Camada de Injeção de Dependência (DI)**
- `container.ts`: Configurar a injeção das implementações (`InMemoryQuoteRepository` e `ExpoShareService`) para as interfaces.

#### **Camada de Casos de Uso (Use Cases)**
- `GetRandomQuoteUseCase`: Lógica para selecionar uma frase aleatória (garantindo variedade).
- `ShareQuoteUseCase`: Orquestração do compartilhamento da frase atual.

#### **Camada ViewModel**
- `useHomeViewModel`:
  - Gerenciamento do estado da frase atual.
  - Lógica de Histórico (Pilha) para funcionalidade de "Voltar" (Swipe Right).
  - Controle do Timer automático (reset ao interagir).
  - Exposição de métodos `next()`, `previous()` e `share()`.

#### **Camada View**
- `QuoteCard`: Componente visual para exibir a frase com a cor dinâmica.
- `HomeScreen`: Tela principal integrando:
  - `GestureDetector` para os gestos de Swipe (Esquerda/Direita).
  - Botão de compartilhamento.
  - Conexão com `useHomeViewModel`.

### 4. Finalização
- Atualizar `src/app/index.tsx` para carregar a `HomeScreen`.
- Atualizar `README.md` documentando a arquitetura (requisito obrigatório).
