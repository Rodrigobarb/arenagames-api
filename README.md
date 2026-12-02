# Arena Games - API (Backend)

API REST do **Arena Games**, sistema simples para cadastrar jogos, equipes e jogadores de e-sports.
Trabalho prático da disciplina de Programação para Web - IFSul Passo Fundo.

## Tecnologias
Node.js, Express, PostgreSQL (biblioteca `pg`) e CORS.

## Banco de dados
| Tabela | Campos | Chave estrangeira |
|---|---|---|
| `jogos` | id, nome, genero | - |
| `equipes` | id, nome, sigla, cidade, jogo | `jogo` → `jogos.id` |
| `jogadores` | id, nickname, nome, funcao, equipe | `equipe` → `equipes.id` |
| `usuarios` | email, senha, tipo (A = admin, U = usuário), telefone, nome | - |

O script está em `database/script_banco.sql`. Ao iniciar, a API cria as tabelas (se não existirem)
e insere dados de exemplo quando o banco está vazio (`database/inicializaBanco.js`).

## Rotas
| Método | Rota | Ação |
|---|---|---|
| GET | `/jogo` | lista todos |
| GET | `/jogo/:id` | busca por id |
| POST | `/jogo` | cadastra |
| PUT | `/jogo` | altera (id no corpo) |
| DELETE | `/jogo/:id` | remove |

O mesmo padrão vale para `/equipe` e `/jogador`.

## Segurança (JWT)
| Método | Rota | Acesso |
|---|---|---|
| POST | `/login` | público: devolve o token JWT |
| POST | `/login/google` | público: recebe o token do Google, confere com o Google e devolve o token JWT |
| POST | `/usuario/cadastro` | público: cria conta de usuário comum |
| GET / PUT | `/usuario` | logado: vê e altera somente os próprios dados |
| GET / POST / PUT | `/jogo`, `/equipe`, `/jogador` | logado (`verificaJWT`) |
| DELETE | `/jogo/:id`, `/equipe/:id`, `/jogador/:id` | só administrador (`verificaJWT` + `verificaAdmin`) |

O token vai no header `authorization`. A chave de criptografia fica na variável `SECRET`
(arquivo `.env` local, veja o `.env.example`, ou variável de ambiente na Render).

Usuários de exemplo: `admin@arenagames.com` (admin) e `usuario@arenagames.com` (comum), senha `123456`.

## Como rodar localmente
Crie o banco `arenagames` no PostgreSQL e execute:
```bash
npm install
npm run start:dev
```
Crie o arquivo `.env` com `SECRET=uma_chave_qualquer`.
Em produção (Render) defina as variáveis `DATABASE_URL`, `SECRET`, `GOOGLE_CLIENT_ID` e `NODE_ENV=production`.

## Estrutura (arquitetura em camadas)
```
config.js        conexão com o banco (local ou nuvem)
index.js         arquivo principal do Express
entities/        classes das entidades
usecases/        consultas SQL e regras de negócio
controllers/     tratam requisição e resposta HTTP
routes/          mapeiam rotas e verbos HTTP para os controllers
database/        script SQL, dados iniciais e inicialização
```
