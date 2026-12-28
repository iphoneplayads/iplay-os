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

## Script de contagem: versionar a URL a cada nova versão

O script `/iplay-contagem.js` é carregado em **todas** as páginas (template
React `index.html`, páginas estáticas de `public/`, bairros, guias e dados)
sempre com a versão na URL: `<script src="/iplay-contagem.js?v=N" defer></script>`
(v2 desde 28/12/2026). **A cada nova versão do script, incrementar o `?v=N`
em todas as páginas** — sem isso o navegador/CDN pode servir a versão antiga
em cache e a contagem nova nunca entra. Vale também para o exemplo de
instalação no cabeçalho do próprio `public/iplay-contagem.js`.

## Banco de dados: cópia e conferência de linhas antes de escrever

**Antes de qualquer escrita no banco, fazer uma cópia (backup) e conferir o
total de linhas** das tabelas afetadas (antes e depois da escrita). **Se o
total de linhas mudar sem explicação, parar e avisar na hora** — não
continuar a operação nem tentar corrigir por conta própria até o dono
confirmar o que aconteceu.
