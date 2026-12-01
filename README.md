# AcessForge — Residência Squad 4 · MVP 3.7.3

> Residência do Porto Digital, Squad 4 — Faculdade SENAC 2026.2

**Copiloto de Handoff de Acessibilidade — Figma → Desenvolvimento**

O AcessForge é um plugin real do Figma integrado a um backend Express. A ferramenta realiza análises determinísticas de acessibilidade e oferece sugestões assistidas por IA, com revisão humana antes da aplicação.

A IA pode ser configurada para utilizar OpenAI (nuvem) ou Ollama (modelo executado localmente).

## Funcionalidades

- Leitura real dos elementos selecionados no Figma.
- Análise determinística local e fallback quando o backend não responde.
- Regras V-01 (contraste), V-02 (nome acessível) e V-03 (texto alternativo).
- Sugestões de nomes acessíveis e textos alternativos por IA.
- Integração com OpenAI e Ollama pelo backend.
- Indicadores de conexão com o backend e provedor de IA.
- Revisão humana antes de aplicar sugestões.
- Login com perfis de administrador e funcionário.
- Cadastro de contas pela tela de login.
- Cadastro administrativo protegido por código privado.
- Gerenciamento de equipes e códigos de acesso.
- Editor de metadata de acessibilidade: nome acessível, texto alternativo e role semântico.
- Armazenamento de metadata no elemento selecionado do Figma.
- Assistente IA integrado ao plugin, com opção de contexto da seleção atual.

## Estrutura do projeto

```text
Residencia_squad4/
├── plugin/            # Plugin do Figma (TypeScript)
│   ├── src/
│   ├── manifest.json
│   └── package.json
├── backend/           # API Express (autenticação, equipes, análise e IA)
│   ├── src/
│   ├── .env.example
│   └── package.json
├── docs/              # Prompts, falhas de prompt e imagens
├── .github/workflows/ # Integração contínua
├── compose.yaml       # Backend em contêiner
├── ASSISTENTE-IA.md
└── DEVOPS-QA.md
```

## Requisitos

- Windows 10/11 ou sistema operacional compatível.
- Node.js 20 ou superior.
- Figma Desktop.
- Ollama, caso escolha utilizar IA local.
- Chave de API da OpenAI, caso escolha utilizar o provedor OpenAI.

## Instalação

### 1. Baixar e preparar o projeto

Extraia o projeto e abra a pasta no VS Code.

### 2. Instalar e configurar o backend

No terminal:

```bash
cd backend
npm install
```

Crie o arquivo `.env` a partir do exemplo:

```bash
copy .env.example .env
```

No Linux/macOS, utilize:

```bash
cp .env.example .env
```

### 3. Configurar o provedor de IA

Escolha entre Ollama ou OpenAI, conforme as instruções das próximas seções.

### 4. Iniciar o backend

Dentro da pasta `backend`, execute:

```bash
npm start
```

Mantenha o terminal aberto enquanto utilizar o plugin.

### 5. Compilar o plugin

Abra outro terminal e entre na pasta `plugin`:

```bash
cd plugin
npm install
npm run build
```

O arquivo compilado ficará em:

```text
plugin/dist/manifest.json
```

### 6. Importar no Figma

1. Abra o Figma Desktop.
2. Abra um arquivo de Design.
3. Acesse o menu de desenvolvimento de plugins.
4. Importe o arquivo `plugin/dist/manifest.json`.
5. Execute o AcessForge.

O cartão de conexão do plugin informa o estado do backend e do provedor de IA.

## Configuração da IA

O provedor é escolhido no arquivo `backend/.env`, por meio da variável `AI_PROVIDER`.

### Opção A — Ollama local

O Ollama permite executar modelos de IA no próprio computador, sem precisar de uma chave de API.

1. Instale o Ollama: https://ollama.com/download
2. Abra o aplicativo e aguarde o serviço iniciar.
3. No terminal, baixe o modelo recomendado:

```bash
ollama pull llama3.2:3b
```

4. Configure o arquivo `backend/.env`:

```dotenv
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=llama3.2:3b
OLLAMA_TIMEOUT_MS=120000
```

5. Não é necessário preencher `OPENAI_API_KEY`.
6. Inicie ou reinicie o backend:

```bash
npm start
```

Quando o serviço estiver acessível e o modelo instalado, o indicador do plugin deverá mostrar o provedor Ollama ativo.

Para testar o modelo antes de abrir o plugin:

```bash
ollama run llama3.2:3b
```

O primeiro download exige internet. Depois, a geração pode funcionar sem conexão, desde que o Ollama esteja em execução e o modelo esteja instalado.

A velocidade depende do hardware disponível. Em computadores sem GPU dedicada, as respostas podem demorar.

Para sair do chat de teste, utilize:

```text
/bye
```

### Opção B — OpenAI

A OpenAI utiliza modelos executados na nuvem e exige uma chave de API.

No arquivo `backend/.env`, configure:

```dotenv
AI_PROVIDER=openai
OPENAI_API_KEY=sua_chave_real
OPENAI_MODEL=gpt-4o-mini
```

A chave pode ser criada em:

https://platform.openai.com/api-keys

**Atenção:** a API é cobrada separadamente da assinatura do ChatGPT. Nunca coloque a chave no código do plugin, não compartilhe o arquivo `.env` e não envie esse arquivo a repositórios públicos.

Depois de alterar as configurações, reinicie o backend.

## Login, equipes e perfis

O AcessForge possui dois perfis de acesso:

- **Administrador:** pode criar equipes, gerenciar códigos de acesso e cadastrar funcionários.
- **Funcionário:** pode utilizar os recursos de análise e consultar os dados da própria equipe.

### Primeiro acesso administrativo

Na primeira inicialização, o backend pode criar uma conta administrativa de demonstração, caso ainda não exista um administrador nos dados locais:

- E-mail: `admin@acessforge.local`
- Senha: `AcessForge@2026`

Essas credenciais são destinadas somente à demonstração local. Altere os valores de `ADMIN_EMAIL`, `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET` no `backend/.env` antes de utilizar o sistema fora desse ambiente.

### Cadastro e acesso de funcionários

O administrador pode criar equipes. O backend gera um código de acesso para cada equipe.

O funcionário pode entrar pela tela de login selecionando **Funcionário** e informando e-mail, senha e código da equipe.

Também é possível selecionar **Criar uma conta** na tela de login e preencher nome, e-mail, senha e código de acesso fornecido pelo administrador.

A conta é vinculada automaticamente à equipe correspondente. E-mails já cadastrados são recusados.

### Cadastro de administrador

O cadastro de administrador exige um código privado configurado no backend por meio da variável:

```dotenv
ADMIN_REGISTRATION_CODE=seu_codigo_privado
```

O código deve ter pelo menos 16 caracteres.

O usuário precisa informar esse código durante o cadastro administrativo. Não coloque esse segredo no código do plugin, em repositórios públicos ou em mensagens compartilhadas.

### Armazenamento dos cadastros

Os dados das contas e equipes são armazenados localmente em:

```text
backend/data/accessforge.json
```

A pasta é criada automaticamente pelo backend.

Faça backup desse arquivo caso precise preservar os cadastros entre instalações.

O backend precisa permanecer em execução para autenticação e gerenciamento. Esta entrega não oferece envio de convites por e-mail nem recuperação automática de senha.

## Uso da análise de acessibilidade

1. Inicie o backend e, caso tenha escolhido Ollama, mantenha o aplicativo em execução.
2. Abra um arquivo Figma Design.
3. Execute o AcessForge.
4. Faça login.
5. Selecione um elemento do arquivo.
6. Execute a análise de acessibilidade.
7. Quando houver uma ocorrência V-02, utilize **Sugerir nome com IA**.
8. Quando houver uma ocorrência V-03, utilize **Sugerir alt text com IA**.
9. Revise o resultado antes de clicar em **Aplicar sugestão**.

As sugestões não são aplicadas automaticamente.

## Regras determinísticas disponíveis

| Regra | Descrição |
|---|---|
| V-01 | Contraste insuficiente para texto normal abaixo de 4.5:1. |
| V-02 | Controle sem nome acessível. |
| V-03 | Imagem sem texto alternativo. |

As regras determinísticas não dependem do provedor de IA. Mesmo quando o backend ou a IA estão indisponíveis, a análise local do plugin continua funcionando.

## Metadata de acessibilidade — MVP 3.7.3

O plugin possui um painel chamado **Metadata de Acessibilidade**, que permite editar:

- Nome acessível.
- Texto alternativo.
- Role semântico.

Para utilizar:

1. Selecione um elemento no Figma.
2. Abra o painel **Metadata de Acessibilidade**.
3. Edite os campos desejados.
4. Clique em **Salvar metadata no elemento**.

Os dados são gravados no elemento selecionado por meio de `setPluginData` e podem ser recuperados quando o elemento for selecionado novamente.

Essas informações servem como metadata de handoff para desenvolvimento. Elas não são atributos ARIA aplicados automaticamente a um site publicado.

## Assistente IA integrado ao Figma

O AcessForge possui uma aba **Assistente IA**, que permite conversar sobre acessibilidade, WCAG, design inclusivo e handoff sem sair do plugin.

Para utilizar:

1. Inicie o backend.
2. Inicie o provedor configurado (Ollama ou OpenAI).
3. Faça login no plugin.
4. Abra a aba **Assistente IA**.
5. Envie suas perguntas.

### Contexto da seleção

A opção **Usar contexto da seleção atual** permite que o assistente receba informações textuais limitadas do elemento selecionado.

Quando ativada, são enviados ao backend:

- Nome do elemento.
- Tipo.
- Dimensões.
- Textos encontrados nas camadas descendentes.
- Metadata de acessibilidade.

Nenhuma imagem, captura de tela ou documento completo é enviado.

Desmarque a opção para conversar sem contexto do documento.

O assistente não altera o arquivo Figma por conta própria. Ele pode recomendar mudanças, mas a aplicação depende de uma ação explícita no plugin.

## Variáveis de ambiente (`backend/.env`)

| Variável | Para que serve | Padrão |
|---|---|---|
| `PORT` | Porta do backend. O plugin espera 3001. | `3001` |
| `CORS_ORIGIN` | Origens aceitas pela API. | `*` |
| `AI_PROVIDER` | `ollama` ou `openai`. Sem a variável, o código usa `openai`. | `ollama` no exemplo |
| `OPENAI_API_KEY` | Chave da OpenAI (somente no backend). | vazio |
| `OPENAI_MODEL` | Modelo da OpenAI. | `gpt-4o-mini` |
| `OLLAMA_BASE_URL` | Endereço do Ollama. | `http://127.0.0.1:11434` |
| `OLLAMA_MODEL` | Modelo local. | `llama3.2:3b` |
| `OLLAMA_TIMEOUT_MS` | Tempo limite por chamada ao Ollama. | `120000` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Administrador inicial. Troque a senha. | ver `.env.example` |
| `ADMIN_SESSION_SECRET` | Assina as sessões. Use um valor longo e aleatório. | troque |
| `ADMIN_REGISTRATION_CODE` | Libera cadastro de administrador (mín. 16 caracteres). | vazio |

> **Aviso sobre o modelo da OpenAI:** a OpenAI anunciou em 14/10/2026 o desligamento de `gpt-4o-mini-2024-07-18` em 14/01/2027, com `gpt-6-luna` como substituto recomendado. Teste o substituto antes de trocar `OPENAI_MODEL`. Fonte: https://developers.openai.com/api/docs/deprecations

## Testes

```bash
cd backend
npm ci
npm test            # 14 testes
```

```bash
cd plugin
npm ci
npm run build
```

## Backend com Docker (opcional)

Na raiz do projeto:

```bash
cp .env.example .env   # Windows: copy .env.example .env
# preencha ADMIN_PASSWORD e ADMIN_SESSION_SECRET
docker compose up --build -d
curl http://localhost:3001/api/health
```

## Documentação de IA

- [`docs/PROMPTS.md`](docs/PROMPTS.md): integrações, prompts em uso e histórico de alterações.
- [`docs/PROMPTS-QUE-FALHARAM.md`](docs/PROMPTS-QUE-FALHARAM.md): falhas, ajustes e validação.

## Limitações conhecidas

- O Ollama precisa estar instalado e em execução no computador que utiliza o plugin.
- Cada usuário que utilizar IA local precisa baixar seu próprio modelo.
- Modelos locais menores podem responder mais lentamente ou apresentar qualidade diferente da OpenAI.
- O modelo `llama3.2:3b` é um ponto de partida, não uma garantia de desempenho em todo hardware.
- A geração de alt text utiliza o nome da camada e a descrição digitada no cartão da ocorrência. Ela não inspeciona os pixels da imagem.
- As sugestões de IA exigem revisão humana.
- As rotas de sugestão e esclarecimento não exigem sessão (somente o chat exige); não exponha o backend na rede.
- A regra V-01 aplica 4,5:1 a todo texto, inclusive texto grande.
- No backend, todo `INSTANCE` e `COMPONENT` sem nome é tratado como controle, o que pode gerar falsos positivos.
- O botão local **Usar nome da camada como alt text** grava o nome da camada; revise o valor.
- Os metadados são armazenados como plugin data para handoff, não como atributos ARIA de uma interface publicada.
- A rota de esclarecimento existe no backend, mas ainda não possui um fluxo próprio de interface nesta versão.
- A análise determinística local permanece disponível quando o backend ou a IA estão indisponíveis.

## Solução de problemas

| Problema | O que verificar |
|---|---|
| Backend indisponível | Confirme que o backend está em execução na porta 3001. |
| Ollama não encontrado | Abra o aplicativo Ollama e verifique `http://localhost:11434`. |
| Modelo não encontrado | Execute `ollama pull llama3.2:3b` ou ajuste `OLLAMA_MODEL`. |
| IA indisponível | Confira `AI_PROVIDER`, as configurações do provedor e reinicie o backend. |
| Erro de compilação | Execute `npm install` e `npm run build` dentro da pasta `plugin`. |
| Problemas de login | Confirme se o backend está ativo e se os dados locais estão disponíveis. |
| Problemas de conexão no Figma | Verifique se o manifesto permite a comunicação com `http://localhost:3001`. |

## Histórico de evolução

| Versão | Principais entregas |
|---|---|
| MVP 2.5 | Plugin integrado ao backend local, regras V-01/V-02/V-03 e fallback local. |
| MVP 3.5 | IA com OpenAI ou Ollama e revisão humana das sugestões. |
| MVP 3.6 | Login, equipes e cadastro de funcionários pelo administrador. |
| MVP 3.7 | Tela de login redesenhada, com perfis de administrador e funcionário. |
| MVP 3.7.1 | Correção do login no Figma, fallback sem `localStorage` e permissão para `localhost:3001`. |
| MVP 3.7.2 | Criação de conta de funcionário pela tela de login. |
| MVP 3.7.3 | Cadastro administrativo protegido por `ADMIN_REGISTRATION_CODE` e editor de metadata de acessibilidade. |

## Segurança antes de publicar

- O arquivo `backend/.env` e a pasta `backend/data/` não devem ser versionados.
- Utilize `backend/.env.example` como modelo para criar sua configuração local.
- Altere `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET` antes de utilizar fora de uma demonstração.
- Defina um `ADMIN_REGISTRATION_CODE` próprio com pelo menos 16 caracteres.
- Nunca envie chaves da OpenAI ou segredos administrativos ao repositório.
- Não compartilhe arquivos de configuração que contenham credenciais.

---

**AcessForge — Copiloto de Handoff de Acessibilidade**

Residência do Porto Digital · Squad 4 · Faculdade SENAC 2026.2
