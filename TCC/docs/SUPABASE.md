# Banco de dados e armazenamento — Supabase

## 1. Qual banco será usado

O projeto usará o **Supabase**, que é um serviço de banco de dados na nuvem baseado em **PostgreSQL**. Na prática, é o mesmo banco PostgreSQL que já estava previsto no planejamento, só que hospedado pelo Supabase. Isso mantém tudo o que foi decidido no TCC (queries SQL diretas com a biblioteca `pg`), sem precisar mudar a lógica do sistema.

O Supabase foi escolhido porque facilita a hospedagem: não é preciso instalar PostgreSQL no computador, o banco fica na internet e pode ser acessado de qualquer máquina usada na apresentação.

## 2. Como a conexão funciona

O sistema continua usando uma variável chamada `DATABASE_URL`, que guarda o endereço de conexão do banco. No Supabase, essa informação é encontrada no painel do projeto, em **Configurações → Database → Connection string**.

Quando o sistema liga, ele verifica se essa variável existe:

- **Se existir**, conecta no Supabase e passa a guardar tudo lá.
- **Se não existir**, usa o arquivo local `data.json`, apenas para a demonstração funcionar sem internet.

O código reconhece quando o endereço é do Supabase e já aplica a configuração de segurança necessária (SSL), então não precisa fazer nada além de colar a URL.

## 3. O que muda em relação ao arquivo local

Quase nada para o estudante. Ele continua criando conta, respondendo, voltando depois e vendo resultados da mesma forma.

A diferença é onde os dados ficam: em vez de um arquivo dentro da pasta do projeto, eles passam a ficar nas tabelas do Supabase, na nuvem. Isso traz algumas vantagens:

- os dados não dependem de um computador específico;
- várias máquinas podem acessar o mesmo banco;
- o sistema pode ser publicado na internet futuramente;
- há painel para acompanhar os dados e fazer backup.

## 4. Tabelas criadas

O arquivo `server/schema.sql` contém a criação das tabelas. Basta executar esse SQL no Supabase (no menu SQL Editor) uma única vez. São elas:

| Tabela | O que guarda |
| --- | --- |
| `usuarios` | nome, usuário, senha protegida, idade, cidade e datas |
| `sessoes` | logins ativos e sua validade |
| `questionario_progresso` | em qual pergunta o estudante parou e o que já respondeu |
| `resultados` | compatibilidade das áreas e área principal das tentativas |
| `simulados` | acertos e porcentagem dos treinos |
| `auditoria` | registro de entradas e ações relevantes |

As tabelas de resultados e simulados guardam somente os cinco registros mais recentes de cada estudante.

## 5. Como configurar passo a passo

1. Criar um projeto gratuito no Supabase.
2. Copiar a Connection String do banco (modo "Transaction" ou "Session") no painel do projeto.
3. Abrir o SQL Editor do Supabase e executar o conteúdo de `server/schema.sql`.
4. Na pasta `server`, criar um arquivo `.env` com:

```
DATABASE_URL=postgres://usuario:senha@host:6543/postgres
DB_PROVIDER=supabase
JWT_SECRET=uma_chave_secreta
PORT=3000
```

5. Instalar as dependências e ligar o servidor:

```
npm install
npm start
```

Se tudo estiver certo, aparecerá no terminal a mensagem `[db] PostgreSQL conectado (Supabase)`.

## 6. Segurança dos dados

- As senhas continuam sendo guardadas com hash, nunca em texto puro.
- O acesso usa token com validade.
- Cada estudante só vê os próprios dados.
- O Supabase permite configurar regras de acesso (RLS) para reforçar ainda mais a proteção — recomendável antes de publicar o site.

## 7. Se o Supabase estiver fora do ar

O sistema principal continua funcionando normalmente em modo local com o arquivo `data.json`. Essa alternativa existe para a apresentação não travar caso falte internet.
