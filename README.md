# Lar Encontro com Jesus — site 2.0

Site público e central de aprendizagem do Sistema Cestas Lar. Documentação atual: **3.5.9 Beta**. A versão realmente disponível para download é determinada pelo manifesto assinado, não pelo texto do site. A beta é destinada à homologação com dados fictícios.

Desenvolvimento: Gabriel Botelho Lima e José Luiz Campello Lima.

Site oficial: https://cestaslar.botelholabs.com.br/

Portfólio: https://botelholabs.com.br/

O domínio personalizado é definido pelo CNAME existente. Preserve-o e confirme HTTPS no GitHub Pages.

## Páginas

- [Início](index.html)
- [Aprenda a usar](aprenda.html), [Guia rápido](guia-rapido.html) e [Manual completo](manual.html)
- [Atualizações](atualizacoes.html)
- [Segurança](seguranca.html), [Privacidade](privacidade.html) e [Termos](termos.html)
- [Suporte](suporte.html) e [Administração](admin.html)

## Publicação do site 2.0

Extraia o pacote de atualização e copie o seu conteúdo à raiz de `main`, mantendo a subpasta `guia/`. GitHub Pages: `main` / `(root)`. O pacote não é uma nova versão do executável. Não substitua nem apague `version.json`, `politica-admin.json`, `licencas-restricoes.json`, `site.js`, `admin-link.js`, as imagens institucionais, os PDFs históricos ou outros arquivos que não estejam no pacote. O site 2.0 usa `site-v2.css`, `site-v2.js` e `guia.js` junto com os estilos e scripts existentes.

## Documentação

O manual mantém os 27 capítulos e as âncoras da ajuda contextual do aplicativo. A navegação acompanha a rolagem, pesquisa por termos sem acentuação e dispõe de índice móvel. Tema, tamanho do texto, contraste, movimento e última posição de leitura são armazenados localmente no navegador. Os PDFs da 3.5.9 foram gerados a partir do HTML atualizado. Edições anteriores permanecem acessíveis como histórico, não como instruções atuais.

Os mapas de cliques são ilustrações didáticas. Não são fotografias do aplicativo. Para incluir capturas reais novas, utilize somente dados fictícios, confira os arquivos quanto a senhas, licenças e informações pessoais e publique `guia/capturas/index.json` com `version: "3.5.9-beta"` e a lista `captures` dos identificadores correspondentes aos elementos `data-capture` do manual. As capturas antigas não são carregadas pela documentação atual.

## Atualizações do aplicativo (independentes do site)

O download em Início e Atualizações é controlado por `site.js`, que verifica Ed25519 no manifesto e exibe o SHA-256. O hash exibido permite conferir o instalador; o site não verifica automaticamente os bytes baixados. O manifesto só aceita canais e URLs autorizados, versões opcionais e sequências válidas. Nunca publique uma chave privada. A chave pública oficial já está incorporada no script existente.

Para um novo lançamento, homologue o instalador, publique-o em GitHub Releases, assine o manifesto com a chave privada mantida fora do repositório e só então publique `version.json`. Não edite manualmente os campos assinados. O site 2.0 não exige nenhum desses passos.

## Licenciamento institucional

A central protegida por Cloudflare Access está vinculada por `admin-link.js`. A publicação de comunicados de licença e política administrativa é independente da atualização do site. Apenas os JSONs assinados devem ser publicados quando necessário. Nunca publique códigos de recuperação, licenças individuais, chaves privadas, tokens, dados de famílias, bancos, backups ou o código administrativo do Worker.

A homologação integral do MFA, dos mecanismos de emergência e da interface Windows ainda deve ser concluída antes do uso com dados reais. Consulte as páginas institucionais, de natureza preliminar.

## Integração Botelho Labs — pacote complementar

Este pacote atualiza somente páginas HTML e este README, adicionando o vínculo de portfólio, URLs canônicas e corrigindo o endereço antigo do manual. Preserve os créditos dos dois desenvolvedores, a instituição, o CNAME já presente, os PDFs, as imagens e todos os JSONs assinados. Não contém manifesto de nova versão nem instalador. Antes da publicação, compare com o commit mais recente para preservar alterações posteriores. Confirme HTTPS, navegação, ajuda e download após publicar.

## Identidade visual — dezembro de 2026
`icone.png` e `favicon.ico` usam a arte modernizada do Sistema Cestas Lar aprovada no portfólio Botelho Labs. Este pacote não muda a versão anunciada pelo manifesto assinado.

## Lançamento 3.5.9 Beta

Este pacote reúne as páginas do site, identidade visual atualizada, notas P01–P29, guia rápido e manual revisados. Os textos descrevem o código de referência 3.5.9; não constituem homologação no Windows. Os PDFs antigos continuam no repositório como histórico. A versão do download permanece determinada pelo `version.json` válido.

### Ordem de publicação
1. Homologue a base 3.5.9 no Windows com dados fictícios. Na Central de Desenvolvimento, gere o executável e o instalador.
2. Crie o GitHub Release com tag `v3.5.9-beta`, marcado como pre-release, e anexe `Instalar_CestasLarQt_3_5_9_beta.exe`. Confira o nome efetivo no arquivo gerado.
3. Execute `ASSINAR_MANIFESTO.bat` (ou opção Assinar manifesto atual na central). Utilize a chave privada oficial somente no computador local. Confirme sequência 359, canal beta, enabled true, mandatory false, URL e SHA-256 do instalador publicado. Nunca publique o modelo desativado.
4. Copie os arquivos deste ZIP na raiz de `main`. Preserve CNAME, .nojekyll, PDFs históricos, `site.js`, `admin-link.js`, `licencas-restricoes.json` e `politica-admin.json`. Compare com a versão atual do repositório antes de substituir se houve mudanças posteriores ao ZIP de referência.
5. Publique o `version.json` recém-assinado somente após conferir o instalador no GitHub Releases. Não altere seus campos manualmente. O ZIP do site não contém manifestos nem chaves.
6. Confira HTTPS, navegação, manual, PDFs, botão de download e hash; teste a consulta pelo aplicativo.
