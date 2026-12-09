# Isaque Rodrigues · link da bio

Site estático (HTML, CSS e JS puros), sem build e sem dependências.

- `index.html`: página principal (link da bio)
- `diagnostico.html`: Diagnóstico de Posicionamento (15 perguntas + resultado)
- `assets/css/`, `assets/js/`: estilos e scripts de cada página
- `assets/img/`: imagens em WebP (vários tamanhos) + `og-image.jpg` para compartilhamento
- `assets/fonts/`: Inter e Inter Tight hospedadas localmente

## Antes de publicar

Troque `SEU-DOMINIO.com.br` pelo domínio real (com https) nas tags `og:url` e `og:image`
dos dois HTML. Com o domínio definido, pode adicionar também:
`<link rel="canonical" href="https://dominio/">`.

## Onde editar contatos

No início de cada JS, no bloco `===== CONFIGURAÇÃO =====`:

- `assets/js/main.js`: `WHATSAPP` (vazio = direct do Instagram), `DM`, `DIAGNOSTICO`
- `assets/js/diagnostico.js`: `WHATSAPP`, `DM`, `LINKS`; perguntas e textos logo abaixo (Q, PERFIS, ARQ, EST, ESTADOS)

## Cache sugerido

- `assets/*`: cache longo (30 dias ou mais)
- `*.html`: cache curto
