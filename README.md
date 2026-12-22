# Website JRauto — guia de publicação

Não precisas de programar. Precisas de contas gratuitas em GitHub, Supabase e Netlify, e do Gmail da JRauto.
Guarda todas as palavras-passe num local seguro e nunca as coloques nos ficheiros do projeto.

## 1. Base de dados (Supabase)
1. Em supabase.com cria um projeto numa região da União Europeia. Guarda a palavra-passe da base de dados.
2. Abre **SQL Editor**, cola todo o conteúdo de `db/supabase-instalar.sql` e carrega em **Run**.
3. Em **Connect > Transaction pooler** copia o endereço (porta 6543) e substitui `[YOUR-PASSWORD]`. É o `DATABASE_URL`.
   Usa uma palavra-passe só com letras e números, para não estragar o endereço.
4. Recomendado: em **Project Settings > Database > SSL** descarrega o certificado e coloca o conteúdo em `DATABASE_CA_CERT`.

## 2. Email de notificação (Gmail)
1. Na conta JRauto.2600@gmail.com ativa a **verificação em dois passos**.
2. Procura **Palavras-passe de aplicações** e cria uma para "Website". Os 16 caracteres são o `SMTP_PASS`.

## 3. Acesso de administrador
Abre `gerar-acesso.html` no computador (duplo clique), escolhe uma palavra-passe e copia os dois valores.

## 4. Publicar (GitHub + Netlify)
1. Em github.com cria um repositório **privado** e usa **Add file > Upload files** para enviar o conteúdo desta pasta.
2. Em netlify.com escolhe **Add new project > Import an existing project** e seleciona o repositório.
3. Antes de publicar, adiciona em **Environment variables**:

| Nome | Valor |
|---|---|
| NEXT_PUBLIC_SITE_URL | endereço final, ex.: https://jrauto.netlify.app |
| DATABASE_URL | passo 1 |
| DATABASE_CA_CERT | passo 1 (opcional) |
| SMTP_HOST | smtp.gmail.com |
| SMTP_PORT | 465 |
| SMTP_USER | JRauto.2600@gmail.com |
| SMTP_PASS | passo 2 |
| NOTIFY_EMAIL | JRauto.2600@gmail.com |
| ADMIN_EMAIL | JRauto.2600@gmail.com |
| ADMIN_PASSWORD_HASH_B64 | passo 3 |
| SESSION_SECRET | passo 3 |

4. Publica. Se mudares uma variável, faz **Deploys > Trigger deploy**.

## 5. Testar depois de publicar
- [ ] Enviar um pedido de orçamento com uma fotografia e confirmar o email (ver também o spam)
- [ ] Pedir uma marcação e enviar uma mensagem
- [ ] Entrar em `/admin`, ver o pedido, mudar o estado e apagá-lo
- [ ] No telemóvel: Ligar, SMS, Email e WhatsApp

## 6. Antes de divulgar (obrigações legais — confirma com o teu contabilista)
- [ ] Em **/admin/definicoes**: nome legal, NIF, morada/sede e entidade de resolução de litígios
- [ ] Registo no Livro de Reclamações Eletrónico (a ligação já está no rodapé)
- [ ] Rever os textos de privacidade e termos, incluindo o prazo de 12 meses (apaga pedidos antigos no painel)

## 7. Google
1. Domínio próprio (ex.: .pt): compra e liga em **Netlify > Domain management**; atualiza `NEXT_PUBLIC_SITE_URL`.
2. Em search.google.com/search-console adiciona o domínio e envia `/sitemap.xml`.
3. Cria um **Perfil da Empresa no Google** como negócio com área de serviço (sem mostrar morada): Lisboa e Setúbal.

## Bom saber
- Supabase gratuito: 500 MB e o projeto é **pausado após 1 semana sem atividade** (os formulários deixam de funcionar até o reativares). O plano Pro evita isso.
- Netlify gratuito tem limites mensais; se forem ultrapassados o site fica suspenso. Vigia o consumo.
- As fotografias ficam guardadas na base de dados (comprimidas).
- Financiamento: desligado. Só ativar em Definições com parceiro e requisitos legais cumpridos.

## Para programadores
`cp .env.example .env.local`, depois `npm install`, `npm run db:setup`, `npm run dev`.
Next.js, TypeScript, Tailwind, PostgreSQL (Supabase). Autenticação própria de um administrador (bcrypt + cookie assinado).
