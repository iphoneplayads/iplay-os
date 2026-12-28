# AGENTS.md — iplay-os (iplayrio.com.br)

## Regra obrigatória antes de toda publicação (deploy)

**Antes de publicar qualquer build no servidor (Hostinger, domínio
iplayrio.com.br), comparar o conteúdo do `public_html` do servidor com o
conteúdo do repositório/build e listar explicitamente os arquivos que
existem só no servidor (não estão no repo).**

Motivo: já houve página publicada manualmente no servidor que não estava no
repositório; um deploy que sobrescreve/espelha o `public_html` apaga essas
páginas sem aviso (foi o que aconteceu em 28/12/2026 com os guias
`/orientacoes/bateria-iphone-inchada-o-que-fazer/`,
`/orientacoes/iphone-nao-carrega-o-que-fazer/` e
`/orientacoes/tela-iphone-com-listras-ou-mancha/`, recuperados depois para
`public/orientacoes/<slug>/index.html`).

Procedimento mínimo:

1. Listar os arquivos do `public_html` no servidor (Hostinger — File Manager
   ou equivalente) e os arquivos do build (`dist/`) que será publicado.
2. Listar os arquivos **só-no-servidor** (existem no `public_html`, não
   existem no repo/build) e os **só-no-build**.
3. Para cada arquivo só-no-servidor: ou trazê-lo para o repositório antes do
   deploy (padrão: `public/<caminho>/index.html` para página estática
   completa), ou confirmar explicitamente com o dono que ele pode ser
   removido. Nunca deixar o deploy apagar página manual em silêncio.
4. Só então publicar e, depois, verificar ao vivo (HTTP 200) as páginas que
   estavam só no servidor e as páginas alteradas no deploy.

## Arquivos que já viveram só no servidor (não apagar)

O deploy substitui a pasta e apaga o que só existe no servidor. Estes itens
precisam estar no repo (em `public/`) antes de qualquer deploy:

- `public/contar.php` e `public/iplay-contagem.js` — contador agregado de
  conversão v1 (28/12/2026), incluídos no repo em 28/12/2026 depois que um
  deploy os apagou do servidor (404 ao vivo). As páginas de guias e
  `/dados-conserto-iphone-rio/` carregam `/iplay-contagem.js`.
- `public/orientacoes/<slug>/index.html` — os 3 guias recuperados.
- `public/dados-conserto-iphone-rio/index.html` — página de dados.
- **`/novo/` — PENDENTE**: pasta que existia no servidor (403 na raiz) e
  sumiu no deploy de 28/12/2026 (404 depois). Conteúdo ainda não recuperado
  para o repo; antes do próximo deploy, baixar o conteúdo via Hostinger
  (backup/File Manager) e incluir em `public/novo/`, ou confirmar com o
  dono que pode ficar apagada. Não inventar conteúdo para ela.
