# Loja_Carro (AutoShow)

Projeto completo e funcional para loja de carros com:
- Site publico responsivo (home, catalogo, detalhes, sobre, contato)
- Painel administrativo protegido (login, dashboard e CRUD de veiculos)
- API REST em Node.js + Express
- Banco MySQL com schema e dados de exemplo

## 1. Estrutura de pastas

```text
/projeto-loja-carros
  /frontend
    /css
      styles.css
      admin.css
    /js
      api.js
      main.js
      home.js
      catalogo.js
      veiculo.js
      contato.js
      admin.js
    /images
      placeholder.svg
    index.html
    catalogo.html
    veiculo.html
    sobre.html
    contato.html
  /backend
    /controllers
    /models
    /routes
    /middleware
    /config
    /utils
    /uploads
    server.js
  /database
    schema.sql
    seeds.sql
  /admin
    painel.html
  README.md
  .env.example
  package.json
```

## 2. Pre-requisitos

- Node.js 18+ (ou 20+ recomendado)
- MySQL 8+

## 3. Instalacao

1. Acesse a pasta do projeto:

```bash
cd projeto-loja-carros
```

2. Instale as dependencias:

```bash
npm install
```

3. Crie o arquivo `.env` com base no exemplo:

```bash
cp .env.example .env
```

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

4. Ajuste as variaveis de banco no `.env`.

## 4. Banco de dados

1. Execute o schema:

```bash
mysql -u root -p < database/schema.sql
```

2. (Opcional) Popule com dados de exemplo:

```bash
mysql -u root -p < database/seeds.sql
```

## 5. Executar localmente

Modo desenvolvimento:

```bash
npm run dev
```

Modo producao/local simples:

```bash
npm start
```

Servidor padrao: `http://localhost:3000`

## 6. Credenciais padrao do admin

Na primeira inicializacao, o backend cria automaticamente um admin se a tabela `admins` estiver vazia.

- Email padrao: `admin@autoshow.com`
- Senha padrao: `admin123`

Voce pode alterar no `.env`:

- `ADMIN_DEFAULT_EMAIL`
- `ADMIN_DEFAULT_PASSWORD`
- `ADMIN_DEFAULT_NAME`

## 7. Funcionalidades implementadas

### Area publica

- Banner/slider na home
- Busca rapida
- Contador de veiculos disponiveis
- Catalogo com filtros avancados e ordenacao
- Paginacao (12 por pagina)
- Pagina de detalhes com galeria e veiculos similares
- Formulario de contato funcional
- Pagina institucional e pagina de contato com mapa

### Painel administrativo

- Login seguro com `bcrypt`
- Sessao protegida
- Recuperacao de senha por token local
- Dashboard com totais e distribuicao por combustivel
- CRUD completo de veiculos
- Upload multiplo de imagens com preview e otimizacao (`sharp`)
- Acoes rapidas: destacar, marcar vendido, excluir

## 8. Seguranca e performance aplicadas

- SQL Injection: queries parametrizadas (`mysql2`)
- XSS: sanitizacao de entradas e escape no frontend
- CSRF: token obrigatorio em operacoes de escrita
- Sessoes seguras com `express-session`
- Cabecalhos de seguranca com `helmet`
- Imagens otimizadas para `.webp` no upload
- `loading="lazy"` em imagens de catalogo

## 9. Endpoints principais

- `GET /api/vehicles`
- `GET /api/vehicles/highlights`
- `GET /api/vehicles/:id`
- `POST /api/contact`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `GET /api/admin/dashboard`
- `POST /api/uploads`
- `POST /api/vehicles`
- `PUT /api/vehicles/:id`
- `PATCH /api/vehicles/:id`
- `DELETE /api/vehicles/:id`

## 10. Backup do banco de dados

Backup:

```bash
mysqldump -u root -p loja_carros > backup_loja_carros.sql
```

Restauracao:

```bash
mysql -u root -p loja_carros < backup_loja_carros.sql
```

## 11. Troubleshooting

- Erro de conexao MySQL:
  - Verifique `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` no `.env`.
- Erro de CSRF ao enviar formulario:
  - Recarregue a pagina para renovar sessao/token.
- Upload nao funciona:
  - Confira limite de 5MB por arquivo e se os arquivos sao imagem.
- Login falhando:
  - Confirme se tabela `admins` esta vazia na primeira execucao para auto-criacao do usuario padrao.

## 12. Proximas melhorias sugeridas

- Adicionar envio de email real na recuperacao de senha
- Substituir sessao em memoria por Redis
- Implementar testes automatizados (API + frontend)
- Integrar CDN para imagens em producao
