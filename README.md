# Desânimo Diário 😞

Aplicativo de demonstração desenvolvido em React Native + Expo para exibir frases "desmotivacionais" com um toque de humor. O objetivo é ilustrar o processo de publicação na Google Play Store.

## 🧱 Arquitetura: MVVM Sofisticado

A aplicação segue rigorosamente os princípios de Clean Architecture e SOLID, dividida em camadas com responsabilidades únicas e fluxo de dependência unidirecional.

### Fluxo de Dependência
```
View → ViewModel → Use Cases → Domínio (← Infra injetada)
```

### Camadas

1.  **View** (`src/view`): Componentes React Native e telas. Responsável apenas pela renderização. Não contém lógica de negócio.
2.  **ViewModel** (`src/viewmodel`): Hooks que gerenciam o estado da View e interagem com os Use Cases.
3.  **Use Cases** (`src/usecase`): Contém as regras de negócio puras (ex: obter frase aleatória, compartilhar).
4.  **Domínio** (`src/model`): Entidades e Interfaces (Contratos) do sistema.
5.  **Infraestrutura** (`src/infra`): Implementações concretas das interfaces (Repositórios em memória, Serviços de compartilhamento Expo).
6.  **Injeção de Dependência** (`src/di`): Container responsável por resolver as dependências e injetar as implementações corretas.

## 📂 Estrutura de Pastas

```
src
├── app                  # Rotas (Expo Router)
│   ├── _layout.tsx
│   └── index.tsx
│
├── di                   # Injeção de Dependências
│   └── container.ts
│
├── infra                # Implementações Concretas
│   ├── data
│   │   └── quotesData.ts
│   ├── repositories
│   │   └── InMemoryQuoteRepository.ts
│   └── services
│       └── ExpoShareService.ts
│
├── model                # Domínio (Entidades e Interfaces)
│   ├── entities
│   │   └── Quote.ts
│   ├── repositories
│   │   └── IQuoteRepository.ts
│   └── services
│       └── IShareService.ts
│
├── usecase              # Regras de Negócio
│   ├── GetRandomQuoteUseCase.ts
│   └── ShareQuoteUseCase.ts
│
├── view                 # Interface do Usuário
│   ├── components
│   │   └── QuoteCard.tsx
│   └── screens
│       └── HomeScreen.tsx
│
└── viewmodel            # Gerenciamento de Estado
    └── useHomeViewModel.ts
```

## ✨ Funcionalidades

- **Frases Aleatórias**: Exibe frases pessimistas com cores pastel aleatórias.
- **Avanço Automático**: As frases mudam a cada 10 segundos.
- **Navegação Manual**:
  - Deslize para a **Esquerda**: Próxima frase.
  - Deslize para a **Direita**: Frase anterior (histórico).
- **Compartilhamento**: Gera uma imagem da frase atual e compartilha via WhatsApp, Instagram, etc.

## 🚀 Tecnologias

- React Native (Expo)
- TypeScript
- React Native Gesture Handler (Gestos)
- React Native Reanimated (Animações)
- Expo Sharing & View Shot (Compartilhamento)
