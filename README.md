# Restaurante Sabor Express 🥗

![Hero do Restaurante Sabor Express](docs/hero-sabor-express.jpeg)

Aplicação web de delivery para o **Sabor Express**, um restaurante de comida saudável. O cliente consulta o cardápio, personaliza ingredientes, monta o pedido e o administrador acompanha tudo em uma área própria.

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Como rodar](#como-rodar)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Fluxo do usuário](#fluxo-do-usuário)
- [Modelagem](#modelagem)
- [Requisitos](#requisitos)
- [Público-alvo](#público-alvo)
- [Design](#design)
- [Deploy](#deploy)

## Sobre o projeto

O restaurante dependia apenas das redes sociais para divulgação, o que dificultava a comunicação e os pedidos online. O projeto reúne cardápio e pedidos em um site responsivo, com envio de pedidos via WhatsApp.

Além da interface de delivery, a aplicação mantém estado e entidades (`Usuario`, `Pedido`, `Combo`) persistidos localmente via `localStorage` com serialização explícita (`toJSON`/`fromJSON`) e aderência estrita ao TypeScript (`erasableSyntaxOnly`).

## Funcionalidades

**Cliente**

- Cardápio organizado por categorias
- Personalização de ingredientes, com cálculo de calorias
- Montagem do pedido (carrinho) e checkout
- Login, área do usuário, endereço e acompanhamento de pedidos

**Administrador** (`/admin`)

- Dashboard com indicadores (parte deles ainda com dados de exemplo)
- Pedidos separados em pendentes, concluídos e cancelados
- Catálogo, com cadastro e edição de pratos

## Tecnologias

| Tecnologia | Uso |
| --- | --- |
| React 19 | Interface |
| TypeScript 5.9 | Tipagem estática |
| Vite 7 | Servidor de desenvolvimento e build |
| React Router 7 | Rotas |
| react-fast-marquee | Faixa animada |
| CSS | Estilização |
| ESLint | Padronização do código |

## Como rodar

**Pré-requisitos:** [Node.js](https://nodejs.org/) 20.19+ ou 22.12+ e npm.

```bash
git clone <url-do-repositorio>
cd <pasta-do-projeto>
npm install
npm run dev
```

O endereço local aparece no terminal (por padrão, `http://localhost:5173`).

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção |
| `npm run preview` | Serve localmente a versão de produção |
| `npm run lint` | Executa o ESLint |

## Estrutura de pastas

```text
src/
├── assets/         # Imagens e arquivos estáticos importados
├── components/     # Componentes reutilizáveis
├── config/         # Configurações
├── context/        # Contextos do React
├── data/           # Dados da aplicação (ex.: ingredientes)
├── domain/
│   ├── entities/      # Entidades (Prato, Pedido...)
│   ├── enums/         # Enumerações (categorias, tipos de usuário...)
│   ├── interface/     # Contratos
│   └── valueObjects/  # Objetos de valor
├── hooks/          # Hooks personalizados
├── pages/          # Home, Login, User, Endereco, Checkout, Pedido, admin
├── routes/         # Definição das rotas
├── services/       # Serviços
├── styles/         # Arquivos CSS
├── utils/          # Funções utilitárias
├── App.tsx
└── main.tsx
```

## Fluxo do usuário

Home → cardápio → escolha do item → personalização (opcional) → adicionar ao pedido → concluir → pedido via WhatsApp → pagamento → preparo → entrega.

![Fluxo do usuário](docs/fluxo-usuario.jpg)

## Modelagem

Modelagem inicial das entidades `Usuario`, `Prato`, `Combo` e `Pedido`. A implementação pode ter evoluído em relação ao diagrama.

![Diagrama de classes](docs/diagrama-sabor-express.png)

## Requisitos

### Funcionais

| ID | Requisito |
| --- | --- |
| RF01 | Exibir o cardápio dividido em categorias |
| RF02 | Mostrar nome, descrição e preço em cada item |
| RF03 | Abrir o WhatsApp com a mensagem pré-formatada |
| RF04 | Ter Home, Cardápio, Sobre e Contato |
| RF05 | Ter menu funcional no desktop e no mobile |
| RF06 | Permitir personalização de ingredientes com cálculo de calorias |
| RF07 | Oferecer login, área do usuário, endereço e histórico de pedidos |
| RF08 | Disponibilizar área administrativa (`/admin`) para gestão de pedidos e catálogo |

### Não funcionais

| ID | Requisito |
| --- | --- |
| RNF01 | Design responsivo (mobile-first) |
| RNF02 | Boas práticas de UX e acessibilidade |
| RNF03 | Carregamento em menos de 3 segundos |
| RNF04 | HTML semântico e código organizado |
| RNF05 | Compatível com Chrome, Firefox, Edge e Safari |

## Público-alvo

Adultos que valorizam alimentação saudável e praticidade no dia a dia (com foco principal entre 20 e 45 anos).

- **Fabio Menezes, 26, analista de dados:** quer pedir rápido pelo celular, sem instalar aplicativos.
- **Renata Lima, 42, professora:** busca refeições saudáveis para a família, com ingredientes claros e textos legíveis.

## Design

- **Cores:** verde, branco e laranja
- **Tipografia:** Google Fonts (Poppins ou Roboto)
- **Abordagem:** mobile-first, botões de ação destacados e transições suaves
- **Protótipo no Figma:** [sabor express figma](https://www.figma.com/site/RlUYFtLxj6jmuIR2Tdmcir/saborExpress?node-id=0-1&p=f&t=azhfW5s74f5Ckfh8-0)

## Deploy

Hospedagem publicada na Vercel: https://sabor-express-restaurante.vercel.app