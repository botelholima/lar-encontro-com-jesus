# Lar Encontro com Jesus

Site público do projeto de gestão de cestas básicas, doações, estoque e assistência social.

**Fase:** beta interna, sem distribuição pública do aplicativo.

- [Página inicial](index.html)
- [Atualizações](atualizacoes.html)
- [Privacidade](privacidade.html)
- [Segurança](seguranca.html)
- [Termos](termos.html)
- [Suporte](suporte.html)

Criação e desenvolvimento: Gabriel Botelho Lima e José Luiz Campello Lima.

Este repositório contém apenas o site e o manifesto desativado. Não contém código-fonte do aplicativo, banco, backup, credenciais ou chaves.


## Publicação
Todos os arquivos do site (HTML, CSS, JavaScript, imagens, favicon e version.json) devem ficar diretamente na raiz da branch main. GitHub Pages: main / (root).

## Download oficial e navegação móvel

O botão nas páginas Início e Atualizações consulta `version.json` no mesmo site, sem enviar dados pessoais do aplicativo. A versão de teste permanece indisponível. Para liberar a distribuição pública:

1. Homologue e publique o instalador `.exe` oficial no GitHub Releases deste repositório. Não publique a beta com senha administrativa compartilhada, código de teste, bancos, backups ou chaves privadas.
2. Configure `PUBLIC_KEY_B64` em `site.js` com a mesma chave **pública** Ed25519 fixada em `updates.py`. Isto é necessário uma vez, ou ao trocar a chave. Nunca publique a chave privada.
3. Gere e assine o manifesto com `preparar_release.py`, usando `enabled: true`, `channel: stable`, `mandatory: false`, versão estável (ex.: 1.0.0), sequência válida, URL direta do instalador e SHA-256. Publique `version.json` somente após a homologação.
4. A cada lançamento posterior, publique o novo instalador e o novo manifesto assinado; não é necessário alterar o HTML. O botão só libera manifestos estáveis, assinados e com URL autorizada. Em navegadores sem suporte à verificação Ed25519, fica indisponível. O site verifica a assinatura do manifesto, não os bytes do instalador após o download; o SHA-256 é exibido para conferência.

O site continua estático, sem backend. O aplicativo continua sendo exclusivamente para Windows. O menu móvel é retrátil, com tema preservado e fallback de navegação quando JavaScript está desativado.
