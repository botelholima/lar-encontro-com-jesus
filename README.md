# Lar Encontro com Jesus

Site público do projeto de gestão de cestas básicas, doações, estoque e assistência social.

**Fase:** beta em homologação, com revisão de documentação 3.5.8 e pré-lançamentos para testes com dados fictícios. A versão efetivamente disponível é definida pelo manifesto assinado.

A 3.5.4 reúne planejamento de arrecadação, cestas padrão, montagem antecipada do mês seguinte, controle de faltas e vagas, relatórios e impressão, backups automáticos locais e melhorias da revisão interna 3.5.3 (não publicada separadamente).

- [Página inicial](index.html)
- [Atualizações](atualizacoes.html)
- [Privacidade](privacidade.html)
- [Segurança](seguranca.html)
- [Termos](termos.html)
- [Suporte](suporte.html)

Criação e desenvolvimento: Gabriel Botelho Lima e José Luiz Campello Lima.

Este repositório contém o site, o manifesto assinado e instaladores no GitHub Releases. Não publique código-fonte de teste, bancos, backups, credenciais nem chaves privadas. A chave pública é incorporada ao JavaScript.


## Publicação
Todos os arquivos do site (HTML, CSS, JavaScript, imagens, favicon e version.json) devem ficar diretamente na raiz da branch main. GitHub Pages: main / (root).

## Download e navegação móvel

O botão nas páginas Início e Atualizações consulta `version.json` no mesmo site, sem enviar dados pessoais do aplicativo. O download permite versões beta assinadas a partir da sequência 352 e versões estáveis assinadas. As betas destinam-se apenas a testes com dados fictícios. Para publicar uma nova versão:

1. Valide e publique o instalador `.exe` no GitHub Releases deste repositório. Não publique a beta com senha administrativa compartilhada, código de teste, bancos, backups ou chaves privadas.
2. Configure `PUBLIC_KEY_B64` em `site.js` com a mesma chave **pública** Ed25519 fixada em `updates.py`. Isto é necessário uma vez, ou ao trocar a chave. Nunca publique a chave privada.
3. Gere e assine o manifesto com `preparar_release.py`, usando `enabled: true`, `channel: beta` (versão x.y.z-beta) ou `channel: stable` (versão x.y.z), `mandatory: false`, versão correspondente, sequência válida, URL direta do instalador e SHA-256. Publique `version.json` somente após a homologação.
4. A cada lançamento posterior, publique o novo instalador e o novo manifesto assinado; não é necessário alterar o HTML. O botão só libera manifestos assinados, com URL autorizada, política opcional e canal estável ou beta de sequência 352 em diante. Atualize o histórico quando necessário. Não substitua o manifesto por modelos desativados nem altere manualmente seu conteúdo assinado. Em navegadores sem suporte à verificação Ed25519, fica indisponível. O site verifica a assinatura do manifesto, não os bytes do instalador após o download; o SHA-256 é exibido para conferência.

O site continua estático, sem backend. O aplicativo continua sendo exclusivamente para Windows. O menu móvel é retrátil, com tema preservado e fallback de navegação quando JavaScript está desativado.


## Central de aprendizagem 3.5.5
- `aprenda.html`: página inicial dos guias.
- `guia-rapido.html`: roteiro de operação.
- `manual.html`: manual completo e pesquisável, âncoras para ajuda contextual.
- `guia/`: imagens redigidas e manuais PDF.
- `guia.css` e `guia.js`: design e navegação.
Publicar mantendo os arquivos nas pastas originais. Não substituir `version.json` pelo modelo.

A 3.5.6 refina o login, menu lateral, ícones, animações e configurações. O manual HTML acompanha a revisão; PDFs 3.5.5 e 3.5.4 são identificados como edições anteriores. A publicação do instalador e do manifesto assinado é independente.


## Licenciamento institucional desde a 3.5.7
Novo portal admin.html. A URL pública do Worker protegido pelo Cloudflare Access está configurada em admin-link.js. Não envie chaves, tokens, licenças, códigos de recuperação ou o Worker. O pacote de atualização do site não inclui version.json. Os comunicados assinados são baixados pelo proprietário na central e publicados separadamente.

## 3.5.8 Beta
Recuperação de acesso guiada, atalhos da central, edição de produtos conforme vínculos, edição e remoção de itens pendentes e datas de entrega por competência. Manual HTML e guia rápido revisados; PDFs anteriores mantidos. Publique a release `v3.5.8-beta` com `Instalar_CestasLarQt_3_5_8_beta.exe` e somente então o manifesto assinado da sequência 358. Preserve os comunicados `licencas-restricoes.json` e `politica-admin.json` já publicados.
