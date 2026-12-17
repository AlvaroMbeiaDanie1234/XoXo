# Guia Definitivo de Migração para Servidor Próprio (Supabase + Next.js)

Este documento foi criado para evitar dores de cabeça futuras ao migrar a plataforma XoXo (ou similares) de uma infraestrutura Cloud para um servidor Ubuntu próprio (VPS). Ele documenta as lições vitais aprendidas e os passos exatos para uma migração perfeita em menos tempo.

## 1. Exportação e Limpeza da Base de Dados
Ao exportar os dados do Supabase antigo, é fulcral limpar chaves de sistema que possam entrar em conflito.
1. Gere o dump (`public_data.sql`).
2. Passe o ficheiro pelo script de limpeza (ex: `clean_sql.js`) para remover segredos antigos da tabela `system_settings`.
3. Garanta que o ficheiro SQL foi gravado em **UTF-8**, senão os acentos e emojis vão ficar deformados no servidor destino.

## 2. Importação dos Dados Sem Erros de Relacionamento (Foreign Keys)
O PostgreSQL bloqueia a importação se tentar inserir dados numa ordem que quebra os relacionamentos de segurança (Foreign Keys). Para contornar isto e importar à força bruta em segurança:
```bash
# Entrar no servidor de destino e forçar a importação (ignorar restrições)
echo "SET session_replication_role = replica;" | cat - public_data.sql | docker exec -i supabase-db psql -U postgres -d postgres
```
*Isto permite que os dados entrem sem que a base de dados emita dezenas de erros de FK.*

## 3. Substituir URLs Antigos "Escondidos" na Base de Dados
Mesmo que altere o ficheiro `.env`, a base de dados antiga trará links guardados na íntegra (ex: `https://vuyscgfbwhmqydeznphi.supabase.co`). O Next.js vai tentar carregar imagens daí e devolver **erros de formato MIME** porque o endereço antigo não devolve vídeos, devolve uma página de erro (HTML).

Substitua os links correndo:
```bash
docker exec -i supabase-db psql -U postgres -d postgres -c "
UPDATE public.profiles SET avatar_url = REPLACE(avatar_url, 'https://[DOMINIO_ANTIGO]', 'https://[NOVO_DOMINIO]/supabase-api');
UPDATE public.posts SET content_url = REPLACE(content_url, 'https://[DOMINIO_ANTIGO]', 'https://[NOVO_DOMINIO]/supabase-api');
UPDATE public.posts SET thumbnail_url = REPLACE(thumbnail_url, 'https://[DOMINIO_ANTIGO]', 'https://[NOVO_DOMINIO]/supabase-api');
UPDATE public.stories SET media_url = REPLACE(media_url, 'https://[DOMINIO_ANTIGO]', 'https://[NOVO_DOMINIO]/supabase-api');
UPDATE public.messages SET file_url = REPLACE(file_url, 'https://[DOMINIO_ANTIGO]', 'https://[NOVO_DOMINIO]/supabase-api');
"
```

## 4. O Bucket de Media TEM de ser Público
Se usar um script de Node (ex: `upload_all.js`) para enviar gigabytes de ficheiros para a nova pasta `media`, essa pasta poderá ser criada como **Privada** por padrão. Para as imagens surgirem:
- Aceda ao painel do Supabase Studio (ou faça uma chamada via API) e altere as definições da pasta `media` para **Pública** (Public).

## 5. Corrigir WebSockets (Chat) e Reverse Proxy no Apache
O Apache por padrão destrói as ligações WebSocket (`ws://` / `wss://`), o que fará o Supabase Realtime (Chat) retornar um erro mortal: `NS_ERROR_WEBSOCKET_CONNECTION_REFUSED`.

1. Ative os túneis web no servidor:
```bash
a2enmod proxy_wstunnel
a2enmod rewrite
```

2. Adicione estas regras de ouro ao ficheiro HTTPS (`/etc/apache2/sites-available/xoxo.ao-le-ssl.conf`). Elas **têm** de vir antes de qualquer outra regra `ProxyPass /`:
```apache
# Regras para o Supabase Realtime/API passar direto para a porta 8000 do Docker
ProxyPass /supabase-api/realtime/v1/websocket ws://127.0.0.1:8000/realtime/v1/websocket
ProxyPassReverse /supabase-api/realtime/v1/websocket ws://127.0.0.1:8000/realtime/v1/websocket
ProxyPass /supabase-api/ http://127.0.0.1:8000/
ProxyPassReverse /supabase-api/ http://127.0.0.1:8000/

# O Next.js normal
ProxyPass / http://127.0.0.1:3001/
ProxyPassReverse / http://127.0.0.1:3001/
```

3. Reinicie o Apache:
```bash
systemctl restart apache2
```

## 6. O Pormenor Assasino do .env no Next.js
Por fim, como o Next.js "congela" os links no momento da compilação:
1. Certifique-se de que o `.env.local` na pasta `/var/www/XoXo` tem as chaves com o domínio certo.
2. É estritamente obrigatório correr:
```bash
npm run build
pm2 restart all
```
*Se saltar este passo, o código do site que corre no navegador dos utilizadores continuará a apontar para o servidor fantasma antigo.*
