# brunariserio.com

Portfolio da Bruna Risério em HTML, CSS e JavaScript puros. Não tem build, nem framework, nem dependência: o que está nesta pasta é exatamente o que vai pro ar.

## Onde está cada coisa

| Página | Arquivo |
|---|---|
| Home | `index.html` |
| Work (todos os projetos) | `projects/index.html` |
| Cases do CMS | `projects/<nome-do-case>/index.html` |
| Aiva | `aiva/index.html` |
| About | `about/index.html` |
| Página de erro | `404.html` |
| Estilos (cores, fontes, espaçamentos, animações) | `assets/css/style.css` |
| Animações de entrada e logo manuscrito | `assets/js/main.js` |
| Bruce, o gato | `assets/js/bruce.js` (textos e fatos no topo do arquivo) |

### Ajustes rápidos
- **Trocar um texto:** abra o `.html` da página no GitHub, clique no lápis, edite, salve ("Commit changes"). A Vercel publica sozinha em menos de um minuto.
- **Cores e fontes:** estão como variáveis no começo do `style.css` (`--ink`, `--beige`, `--serif`...).
- **Tempo das animações:** também no começo do `style.css` (`--appear-duration`, `--book-duration`...).
- **Animação de entrada num elemento:** adicione `data-appear="x,y,atraso"`. Ex.: `data-appear="0,10,0.2"` sobe 10px com 0.2s de atraso.
- O header e o footer se repetem em cada página. Se mudar um link neles, mude em todos os `.html` (ou peça pro Claude).

## Antes de cancelar o Framer (importante)

Hoje imagens, vídeos e a fonte Grenette Pro ainda estão hospedados no Framer (`framerusercontent.com`). Funciona agora, mas pode sumir depois que a assinatura acabar.

1. Abra `tools/baixar-arquivos-do-framer.html` no navegador e clique em **Baixar tudo**. Sai um `framer-assets.zip`.
2. Coloque os arquivos em `assets/media/` neste repositório.
3. Peça pro Claude trocar os endereços `https://framerusercontent.com/...` por `/assets/media/...` (é uma busca e substituição).

**Sobre a Grenette Pro:** é uma fonte comercial. Usar no site fora do Framer pede licença de webfont. Se a sua licença for só desktop, vale comprar a webfont ou trocar por uma alternativa gratuita.

## Publicar (uma vez só)

1. **GitHub:** crie um repositório (ex.: `portfolio`) e suba esta pasta inteira (Add file → Upload files → arraste tudo).
2. **Vercel:** entre em vercel.com com a conta do GitHub → Add New → Project → escolha o repositório → Deploy. Não precisa mudar nenhuma configuração.
3. **Domínio:** na Vercel, Project → Settings → Domains → adicione `brunariserio.com`. Ela mostra os registros DNS; copie no painel onde o domínio foi comprado (e remova os registros antigos que apontam pro Framer).

Depois disso, qualquer mudança salva no GitHub vai pro ar sozinha.
