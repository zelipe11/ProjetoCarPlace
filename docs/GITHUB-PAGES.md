# Site no GitHub Pages

Endereço: https://zelipe11.github.io/ProjetoCarPlace/

O workflow `.github/workflows/github-pages.yml` publica o Angular em cada push para `master`. Para publicar manualmente, abra **Actions → Publicar CarPlace no GitHub Pages → Run workflow**. A origem em **Settings → Pages** é **GitHub Actions**.

O Pages hospeda o frontend estático. O catálogo é carregado de `data/site.json`, e as rotas usam `#` para permitir abrir e recarregar páginas internas, por exemplo `/ProjetoCarPlace/#/servicos/peliculas`. As imagens respeitam o caminho base informado pelo GitHub. Contato e orçamento continuam direcionando para o WhatsApp.

A versão local com .NET continua usando a API e as rotas convencionais. O .NET não é executado pelo GitHub Pages.

Para compilar essa versão localmente:

```powershell
cd ProjetoCarPlace.Client
npm ci
npm run build:pages -- --base-href /ProjetoCarPlace/
```

Saída: `ProjetoCarPlace.Client/dist/github-pages`.
