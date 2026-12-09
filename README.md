# TBD Studio

Versão estática das 21 páginas públicas da demonstração original em inglês. O site é servido diretamente no domínio do alojamento. A pasta public contém as páginas, o CSS incorporado e os recursos de execução da versão publicada pelo Framer.

## Publicar no Vercel através do GitHub

1. Extrai o ZIP. Cria um repositório no GitHub e coloca o conteúdo da pasta TBD-GitHub na raiz. O ficheiro vercel.json e a pasta public devem estar ao mesmo nível.
2. No Vercel, seleciona Add New → Project, escolhe o repositório e clica em Import.
3. Usa a raiz do repositório como Root Directory. A configuração incluída usa o preset Other, a pasta de saída public e URLs sem extensão. Podes deixar o comando de build em branco.
4. Seleciona Deploy. Abre a página inicial e visita diretamente /about, /case-studies/graphizo e /blog para confirmar o domínio e as rotas.

## Testar localmente

Com Node.js 18 ou superior, executa o comando na pasta que contém este ficheiro.

```sh
node preview.mjs
```

Abre http://127.0.0.1:4173/. O servidor também aceita a variável PORT.

## Conteúdo e integrações

Os ficheiros HTML correspondem às páginas e aos caminhos dos projetos e artigos. O JavaScript compilado pelo Framer ativa as animações e pode voltar a preencher o texto depois de carregar o HTML. Uma alteração de conteúdo duradoura pode exigir alterações no HTML e nos módulos ou dados correspondentes. Este pacote contém o resultado publicado pelo Framer. O projeto de autoria com camadas e coleções CMS editáveis continua no editor de origem.

O design, o texto em inglês, o verde original e os créditos da demonstração foram mantidos. Os formulários e a autenticação estão em modo demonstrativo. Para os utilizar em produção, configura serviços próprios para receber os pedidos e gerir utilizadores. Alguns vídeos incorporados, links comerciais e serviços de terceiros dependem da Internet. A demonstração conserva referências ao domínio de origem nos metadados. Antes de indexar um domínio próprio, atualiza os URLs canónicos e de partilha.
