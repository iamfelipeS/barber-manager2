# Barber Manager 2

## Configurando o Neon

1. Crie um arquivo `.env` na raiz do projeto com base no `.env.example`.
2. No painel do Neon, copie a string de conexao do banco.
3. Preencha as variaveis:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST.neon.tech/DBNAME?sslmode=require&channel_binding=require"
DIRECT_URL="postgresql://USER:PASSWORD@HOST.neon.tech/DBNAME?sslmode=require&channel_binding=require"
```

Observacoes:

- `DATABASE_URL` sera usada pela aplicacao em runtime.
- `DIRECT_URL` sera usada pelo Prisma para operacoes administrativas e migracoes.
- Se o Neon fornecer uma URL pooled e outra direct, use a pooled em `DATABASE_URL` e a direct em `DIRECT_URL`.

## Comandos do banco

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

Se preferir aplicar migracoes versionadas em vez de `db push`:

```bash
npm run db:migrate
```

## Rodando o projeto

```bash
npm run dev
```

Abra `http://localhost:3000` no navegador.
