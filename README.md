<h1 align="center">Pokedex Challenge</h1>

<h3 align="center">
<br>
<img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Pokedex" height="400" align="center">
<br>
</h3>

<p align="center">
<a href="\#pencil2-descrição"\>Descrição</a> •
<a href="\#rocket-tecnologias"\>Tecnologias</a> •
<a href="\#gear-arquitetura-do-projeto"\>Arquitetura</a> •
<a href="\#construction-como-rodar"\>Como Rodar\</a>
</p>

## :pencil2: Descrição

Este projeto foi desenvolvido como parte de um desafio para construir uma Pokedex utilizando **React Native** e **Expo**. O objetivo principal era consumir dados de uma API (PokeAPI), exibir uma listagem de Pokémons usando `FlatList` e criar uma tela de detalhes para cada Pokémon.

As funcionalidades desenvolvidas incluem:

  * **Listagem de Pokémons:** Exibição dos 20 primeiros pokémons da API.
  * **Detalhes do Pokémon:** Uma tela dedicada mostrando o nome, estatísticas e tipos do Pokémon.
  * **Compartilhamento:** Um botão para compartilhar informações do Pokémon com amigos.
  * **Melhorias Pessoais:** Implementação de tematização dinâmica por tipo de Pokémon e paginação com todos os pokémons da API.

-----

## :rocket: Tecnologias

### Frontend (React Native / Expo)

  - ⚛️ **React Native** — Base da aplicação mobile.
  - 🚀 **Expo** — Ambiente de desenvolvimento e ferramentas para `expo-image`, `expo-clipboard`, `Expo Google Fonts`.
  - 🎨 **React Native Paper** — Biblioteca de componentes UI baseados no Material Design.
  - 🔄 **React Navigation** — Gerenciamento de navegação entre telas.
  - 🖼️ **Expo Image** — Componente otimizado para exibição de imagens no Expo.
  - 📋 **Expo Clipboard** — Funcionalidade de copiar para a área de transferência para compartilhamento web.
  - ✒️ **Expo Google Fonts** — Integração fácil de fontes do Google.

### Requisições e API

  - 📡 **Fetch API** — Consumo de dados da PokeAPI.
  - 🐉 **PokeAPI** — Fonte oficial de dados de Pokémon.

### Contexto

  - 💡 **Context API** — Utilizado para controle de temas e gerenciamento de dados globais.

-----

## :gear: Arquitetura do Projeto

```
desafio_pokedex/
├── src/                  # Diretório principal do código-fonte
│   ├── api/              # Lógica para as requisições à PokeAPI
│   ├── components/       # Componentes reutilizáveis (e.g., Card, Button)
│   ├── constants/        # Constantes utilizadas no projeto (e.g., cores, URLs)
│   ├── hooks/            # Hooks customizados
│   ├── providers/        # Provedores de contexto (e.g., ThemeProvider)
│   ├── screens/          # Telas da aplicação
│   └── utils/            # Funções utilitárias
├── assets/               # Arquivos estáticos como imagens e fontes
├── App.js                # Ponto de entrada da aplicação
└── package.json
```

A estrutura é organizada para facilitar a escalabilidade, separando telas, componentes e lógicas em diretórios específicos.

-----

## :computer: Execução

### 📦 Pré-requisitos

  - [Node.js \>= 18](https://nodejs.org)
  - [Yarn](https://yarnpkg.com/) ou [npm](https://www.npmjs.com/)
  - [Expo Go app](https://www.google.com/search?q=https://expo.dev/client) (para testar em dispositivos móveis)

Claro, aqui está a seção atualizada com a informação sobre o acesso via Expo Snack. Adicionei um tópico `:sparkles: Acesso Rápido` para destacar essa opção.

-----

## :computer: Execução

### :sparkles: Acesso Rápido (Expo Snack)

A maneira mais fácil de visualizar o projeto é acessá-lo diretamente pelo Expo Snack, onde o ambiente já está configurado.

**Acesse aqui:** [Guilherme Santiago - Taqtile Case](https://snack.expo.dev/@gssantiago/guilherme-santiago---taqtile-case)

### :wrench: Execução Local

Se preferir rodar o projeto em sua máquina local, siga os passos abaixo.

#### 📦 Pré-requisitos

  - [Node.js \>= 18](https://nodejs.org)
  - [Yarn](https://yarnpkg.com/) ou [npm](https://www.npmjs.com/)
  - [Expo Go app](https://www.google.com/search?q=https://expo.dev/client) (para testar em dispositivos móveis)

#### 🔧 Passo a passo

```bash
# 1. Clonar o repositório
git clone https://github.com/seu-usuario/pokedex-challenge # Atualize com o link do seu repositório

# 2. Entrar no diretório
cd pokedex-challenge

# 3. Instalar dependências
yarn install # ou npm install

# 4. Iniciar o projeto Expo
yarn start # ou npm start
```

Após executar `yarn start`, um QR Code será exibido no terminal. Você pode escaneá-lo com o aplicativo **Expo Go** no seu celular para abrir a aplicação, ou escolher uma das opções para executá-la em um emulador ou no seu navegador.
