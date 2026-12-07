# Gleice Batista Advocacia

Landing page com captação de contatos, blog e painel administrativo.

- **Frontend:** React 19 + Vite, shadcn/ui (Radix + Tailwind CSS 4), Framer Motion, React Router
- **Backend:** Node.js + Express 5, Mongoose, autenticação JWT
- **Banco:** MongoDB Atlas (coleções `leads`, `posts`, `users`)
- **Áreas:** Trabalhista, Consumidor, Previdenciário e Contratos/Cível

```
gleice-batista-advocacia/
├── client/                 site e painel (React)
│   ├── public/             favicon e foto da advogada (gleice.jpg)
│   └── src/
│       ├── components/ui/  componentes shadcn/ui
│       ├── components/site/ seções da landing page
│       ├── pages/          início, blog, artigo
│       ├── pages/admin/    login, contatos, artigos, conta
│       └── lib/content.js  TODOS os textos e dados do escritório
└── server/                 API (Express + MongoDB)
    └── src/
        ├── models/         Lead, Post, User
        ├── routes/         auth, leads, posts
        └── seed.js         artigos de exemplo
```

## 1. Criar o banco no MongoDB Atlas

1. Crie uma conta em https://www.mongodb.com/atlas e um cluster gratuito (M0).
2. Em **Database Access**, crie um usuário com senha.
3. Em **Network Access**, libere o IP do servidor (para testes, `0.0.0.0/0`).
4. Em **Database > Connect > Drivers**, copie a string de conexão e acrescente o nome do banco, por exemplo `/gleice-batista`, antes do `?`.

## 2. Rodar localmente

Requisitos: Node.js 20.6 ou superior.

```bash
npm run install:all

cp server/.env.example server/.env    # preencha MONGODB_URI, JWT_SECRET e o acesso admin
cp client/.env.example client/.env    # preencha o número do WhatsApp

npm run seed   # opcional: cria o admin e 3 artigos de exemplo
npm run dev    # API em :5000 e site em :5173
```

- Site: http://localhost:5173
- Painel: http://localhost:5173/admin (e-mail e senha definidos em `ADMIN_EMAIL` e `ADMIN_PASSWORD`)

O usuário administrador é criado automaticamente na primeira inicialização. Depois do primeiro login, troque a senha em **Minha conta**.

## 3. Personalizar antes de publicar

Os textos foram escritos a partir do Instagram @gleicebatistaadvogada (bio, destaques e legendas) e do LinkedIn (formação e trajetória). Ficam em `client/src/lib/content.js`; o que ainda precisa de confirmação está marcado com `[PREENCHER]`:

- número da OAB (obrigatório na publicidade, Provimento 205/2021), e-mail, endereço, horário de atendimento
- foto: salve em `client/public/gleice.jpg` (retrato vertical, proporção 4:5). Sem a foto, aparece a logo.

Campos deixados vazios (`""`) não aparecem no site.

### Identidade visual

As cores vêm da logo: turquesa `#03989E` e azul-petróleo `#0F2D3F`. Arquivos em `client/public/`:

| Arquivo | Uso |
| --- | --- |
| `logo-horizontal-teal.png` / `-white.png` | topo do site (versão horizontal montada com os elementos da logo original) |
| `logo-teal.png` / `logo-white.png` | logo empilhada original, usada no rodapé, no login e na área da foto |
| `mark-teal.png` / `mark-white.png` | só a pena e o monograma GB |
| `favicon.png`, `apple-touch-icon.png` | ícone da aba e do celular |
| `direito-frase.jpg` | arte "Direito não é aquilo que alguém pode te dar…", usada na seção após "Sobre" |

## 4. Publicar

**Opção A: um único servidor (Render, Railway, VPS)**

```bash
npm run install:all && npm run build
NODE_ENV=production npm start
```

Com `NODE_ENV=production`, a API também entrega o site a partir de `client/dist`. No Render: Build Command `npm run install:all && npm run build`, Start Command `npm start`, e as variáveis do `server/.env.example` no painel.

**Opção B: separado**

- API no Render/Railway (pasta `server`), com `CORS_ORIGIN` apontando para o domínio do site.
- Site na Vercel/Netlify (pasta `client`, build `npm run build`, saída `dist`), com `VITE_API_URL` apontando para a API. Configure o redirecionamento de rotas para `index.html` (SPA).

## API

| Método | Rota | Acesso | Uso |
| --- | --- | --- | --- |
| POST | `/api/leads` | público | formulário de contato (limite de 8 envios/hora por IP, campo anti-robô) |
| GET | `/api/leads` | admin | lista com filtros `status`, `area`, `q`, `page` |
| GET | `/api/leads/stats` | admin | totais por situação e últimos 30 dias |
| GET | `/api/leads/export.csv` | admin | planilha de contatos |
| PATCH / DELETE | `/api/leads/:id` | admin | atualizar situação e anotações / excluir |
| GET | `/api/posts` | público | artigos publicados (`category`, `q`, `page`; `all=1` com login inclui rascunhos) |
| GET | `/api/posts/:slug` | público | artigo e relacionados |
| GET | `/api/posts/id/:id` | admin | artigo para edição |
| POST / PUT / DELETE | `/api/posts[/:id]` | admin | criar, editar, excluir |
| POST | `/api/media` | admin | envio de imagem (corpo binário, até 4 MB) |
| GET | `/api/media/:id` | público | entrega a imagem com cache longo |
| DELETE | `/api/media/:id` | admin | excluir imagem |
| POST | `/api/auth/login` | público | login (limite de 10 tentativas a cada 15 min) |
| GET | `/api/auth/me` | admin | usuário logado |
| PUT | `/api/auth/password` | admin | trocar senha |

## Imagens do blog

No editor de artigos há duas formas de usar imagens:

- **Capa:** clique ou arraste uma imagem para o campo "Imagem de capa". Formato horizontal fica melhor.
- **No meio do texto:** posicione o cursor e use "Inserir imagem" na barra de ferramentas. O texto entre colchetes (`![assim](...)`) vira a legenda.

O painel reduz as imagens para no máximo 1600 px e converte para WEBP antes de enviar, o que deixa cada uma com algumas centenas de KB. Elas ficam gravadas no próprio MongoDB (coleção `media`), sem depender de outro serviço. No plano gratuito do Atlas (512 MB) cabem com folga centenas de artigos ilustrados. Se um dia o volume crescer muito, dá para migrar para um serviço como Cloudinary ou S3 trocando só a rota `server/src/routes/media.js`.

Artigos sem capa exibem automaticamente um fundo azul-petróleo com a pena da logo e o nome da área.

## Adicionar componentes shadcn/ui

O projeto já tem `components.json`, então o CLI funciona normalmente:

```bash
cd client && npx shadcn@latest add dropdown-menu
```

## Observações sobre a publicidade na advocacia

O conteúdo segue o Provimento 205/2021 do CFOAB: tom informativo, sem promessa de resultado, sem menção a valores e sem depoimentos de clientes. Por isso a página não tem seção de depoimentos. Se quiser incluir algo nessa linha, prefira conteúdo informativo (artigos, perguntas frequentes).
