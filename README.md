# AutoShow - Projeto Loja de Carros

Projeto completo e funcional para loja de carros com:
- Site público responsivo (home, catálogo, detalhes, sobre, contato)
- Painel administrativo protegido (login, dashboard e CRUD de veículos)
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

## 2. Pré-requisitos

- Node.js 18+ (ou 20+ recomendado)
- MySQL 8+

## 3. Instalação

1. Acesse a pasta do projeto:

```bash
cd projeto-loja-carros
```

2. Instale as dependências:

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

4. Ajuste as variáveis de banco no `.env`.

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

Modo produção/local simples:

```bash
npm start
```

Servidor padrão: `http://localhost:3000`

## 6. Credenciais padrão do admin

Na primeira inicialização, o backend cria automaticamente um admin se a tabela `admins` estiver vazia.

- Email padrão: `admin@autoshow.com`
- Senha padrão: `admin123`

Você pode alterar no `.env`:

- `ADMIN_DEFAULT_EMAIL`
- `ADMIN_DEFAULT_PASSWORD`
- `ADMIN_DEFAULT_NAME`

## 7. Funcionalidades implementadas

### Área pública

- Banner/slider na home
- Busca rápida
- Contador de veículos disponíveis
- Catálogo com filtros avançados e ordenação
- Paginação (12 por página)
- Página de detalhes com galeria e veículos similares
- Formulário de contato funcional
- Página institucional e página de contato com mapa

### Painel administrativo

- Login seguro com `bcrypt`
- Sessão protegida
- Recuperação de senha por token local
- Dashboard com totais e distribuição por combustível
- CRUD completo de veículos
- Upload múltiplo de imagens com preview e otimização (`sharp`)
- Ações rápidas: destacar, marcar vendido, excluir

## 8. Segurança e performance aplicadas

- SQL Injection: queries parametrizadas (`mysql2`)
- XSS: sanitização de entradas e escape no frontend
- CSRF: token obrigatório em operações de escrita
- Sessões seguras com `express-session`
- Cabeçalhos de segurança com `helmet`
- Imagens otimizadas para `.webp` no upload
- `loading="lazy"` em imagens de catálogo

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

Restauração:

```bash
mysql -u root -p loja_carros < backup_loja_carros.sql
```

## 11. Troubleshooting

- Erro de conexão MySQL:
  - Verifique `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` no `.env`.
- Erro de CSRF ao enviar formulário:
  - Recarregue a página para renovar sessão/token.
- Upload não funciona:
  - Confira limite de 5MB por arquivo e se os arquivos são imagem.
- Login falhando:
  - Confirme se tabela `admins` está vazia na primeira execução para auto-criação do usuário padrão.

## 12. Próximas melhorias sugeridas

- Adicionar envio de email real na recuperação de senha
- Substituir sessão em memória por Redis
- Implementar testes automatizados (API + frontend)
- Integrar CDN para imagens em produção
