# CarPlace Auto Care

Site institucional em **Angular 21 + ASP.NET Core 8**, organizado a partir do projeto `ProjetoSiteModa`. O servidor entrega o frontend compilado e uma API com o catálogo de serviços.

## Executar no Visual Studio

1. Abra `ProjetoCarPlace.sln` no Visual Studio 2022 com desenvolvimento ASP.NET instalado.
2. Mantenha `ProjetoCarPlace` como projeto de inicialização e selecione o perfil **http**.
3. Pressione **F5** e acesse **http://localhost:5052**.

Requisitos: SDK .NET 8 e Node.js 22.12+ ou 24. O build instala as dependências npm na primeira execução e compila o Angular automaticamente. A primeira compilação leva mais tempo.

Pelo terminal, na raiz:

```powershell
dotnet run --project ProjetoCarPlace --launch-profile http
```

## Desenvolvimento com recarga automática

Terminal 1, na raiz:

```powershell
dotnet run --project ProjetoCarPlace --launch-profile http
```

Terminal 2:

```powershell
cd ProjetoCarPlace.Client
npm start
```

Acesse `http://localhost:4200`. O proxy encaminha `/api` para o .NET na porta 5052.

## Páginas e comportamento

- `/`: apresentação, serviços em destaque, parceria 3M, trabalhos e perguntas frequentes.
- `/servicos`: catálogo com filtros de proteção, tecnologia e personalização.
- `/servicos/:slug`: detalhes, benefícios e orçamento com serviço pré-selecionado.
- `/sobre`: empresa, valores e link para avaliações no Google Maps.
- `/galeria`: fotos ampliáveis, navegação por botões ou teclado e fechamento por Escape.
- `/contato`: formulário validado que prepara uma mensagem para o WhatsApp. A mensagem só é enviada quando o visitante a envia no WhatsApp. Não existe armazenamento de dados pessoais nem confirmação automática de agendamento.

Layout responsivo, menu móvel, navegação por teclado, foco visível e respeito à preferência por movimento reduzido.

## Onde editar

- Conteúdo, serviços, contatos e galeria: `ProjetoCarPlace.Client/public/data/site.json`.
- Fotos e logotipo: `ProjetoCarPlace.Client/public/images/`.
- Estilos, cores e responsividade: `ProjetoCarPlace.Client/src/styles.scss`.
- Páginas e componentes: `ProjetoCarPlace.Client/src/app/`.
- API: `ProjetoCarPlace/Program.cs`.

O JSON é compartilhado entre o frontend e a API, copiado para `Data/site.json` no build. Reinicie a aplicação após alterar o catálogo. `ProjetoCarPlace/wwwroot` é saída gerada: não edite seus arquivos diretamente. As páginas Razor originais do template estão excluídas da compilação.

## Verificar e publicar em um servidor .NET

```powershell
dotnet build ProjetoCarPlace.sln
dotnet publish ProjetoCarPlace -c Release -o artifacts/publish
```

Execute a pasta publicada em um servidor com ASP.NET Core 8, por exemplo IIS com Hosting Bundle, ou `dotnet ProjetoCarPlace.dll`. Angular e API são servidos pela mesma aplicação. Configure domínio e HTTPS na hospedagem. Nenhuma publicação externa foi configurada.

Com o site executando, teste as rotas e a integração:

```powershell
node scripts/check-site.mjs
```

Use `CARPLACE_BASE_URL` para testar outra URL. APIs disponíveis: `GET /api/health`, `GET /api/site`, `GET /api/servicos` e `GET /api/servicos/{slug}`. Serviços e endpoints inexistentes da API retornam 404.
