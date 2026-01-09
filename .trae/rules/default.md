## 🎯 Objetivo do Projeto

Desenvolver uma aplicação **React Native + TypeScript (Expo)** para **Android e iOS**, utilizando uma arquitetura **MVVM Sofisticado**, garantindo:

- Código limpo, testável e desacoplado  
- Baixa dependência entre camadas  
- Facilidade de manutenção e evolução  
- Aderência aos princípios **SOLID**, com foco em:
  - **Responsabilidade Única (SRP)**
  - **Inversão de Dependência (DIP)**

## 🧱 Arquitetura: MVVM Sofisticado

A aplicação é dividida em **5 camadas bem definidas**, refletidas diretamente na **estrutura de pastas**.

### Camadas

1. **View**
   - Componentes React Native
   - Responsáveis **exclusivamente pela renderização**
   - Não contém regras de negócio

2. **ViewModel**
   - Hooks (`useXxxViewModel`)
   - Gerenciam estado da View e expõem ações
   - Nunca acessam infraestrutura diretamente

3. **Use Cases**
   - Orquestram regras de negócio
   - Coordenam entidades, serviços e repositórios
   - Não conhecem UI nem detalhes técnicos

4. **Domínio (Model)**
   - Entidades
   - Interfaces (serviços e repositórios)
   - Erros de domínio
   - Não depende de nenhuma outra camada

5. **Infraestrutura**
   - Implementações concretas
   - Firebase, Supabase, APIs, mocks, etc.
   - Plugada **somente via injeção de dependências**

---

## 🔀 Regra de Dependência (OBRIGATÓRIA)

As dependências **DEVEM seguir estritamente** o fluxo abaixo:

```
View → ViewModel → Use Cases → Domínio
```

🚫 **É PROIBIDO**:

- View acessar Use Cases diretamente
- ViewModel acessar Infraestrutura
- Use Cases dependerem de implementações concretas
- Domínio importar qualquer camada externa

---

## 🧩 Injeção de Dependências

- Toda dependência concreta deve ser **injetada**
- Interfaces pertencem ao **Domínio**
- Implementações pertencem à **Infraestrutura**
- O container de DI é o **único ponto autorizado** a conhecer implementações concretas

📁 Local padrão do container:
```
src/di/container.ts
```

---

## 📂 Estrutura de Pastas (Referência Arquitetural)

> ⚠️ Esta estrutura é **conceitual**.  
> Os agentes devem manter a **mesma lógica de organização** no projeto real.

```
src
├── app
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── home.tsx
│   └── signup.tsx
│
├── di
│   └── container.ts
│
├── infra
│   ├── repositories
│   │   └── supabaseUserRepository.ts
│   └── services
│       ├── firebase
│       │   ├── firebase.ts
│       │   └── firebaseAuthService.ts
│       ├── supabase
│       │   ├── supabase.ts
│       │   └── supabaseAuthService.ts
│       └── fakeAuthService.ts
│
├── model
│   ├── entities
│   │   └── user.ts
│   ├── errors
│   │   ├── authError.ts
│   │   └── validationError.ts
│   ├── repositories
│   │   └── iUserRepository.ts
│   └── services
│       └── iAuthService.ts
│
├── usecase
│   ├── iAuthUseCases.ts
│   └── authUseCases.ts
│
├── view
│   ├── components
│   └── screens
│       ├── index.tsx
│       ├── home.tsx
│       └── signup.tsx
│
└── viewmodel
    ├── useLoginViewModel.ts
    ├── useSignupViewModel.ts
    └── useHomeViewModel.ts
```

---

## 📘 README – Regra Obrigatória

O arquivo **README.md** do projeto **DEVE conter**:

1. Representação atualizada da estrutura de pastas  
2. Explicação resumida das camadas  
3. Fluxo de dependências  
4. Referência explícita ao **MVVM Sofisticado**

---

## 🧠 Regras por Camada

### 🖼 View
- Apenas JSX e estilos
- Sem lógica de negócio
- Sem acesso a serviços, APIs ou repositórios
- Comunicação apenas via ViewModel

### 🧠 ViewModel
- Hooks (`useXxxViewModel`)
- Chamam Use Cases
- Controlam estado da View
- Não conhecem detalhes de infraestrutura

### ⚙️ Use Cases
- Funções ou classes focadas em uma responsabilidade
- Recebem dependências via interfaces
- Não importam nada de `infra` ou `view`

### 🧬 Domínio
- Código puro TypeScript
- Sem dependência de React, Expo ou bibliotecas externas

### 🔌 Infraestrutura
- Implementações concretas
- Pode depender de SDKs externos
- Nunca é importada diretamente fora do container

---

## ❌ Anti-Padrões (PROIBIDOS)

- Importar SDKs fora da camada `infra`
- `useEffect` chamando API diretamente
- Use Cases acessando SDKs
- ViewModel contendo JSX
- Interfaces fora da camada de domínio