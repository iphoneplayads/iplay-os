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
