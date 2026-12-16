# Fazenda Vista da Serra: site

Landing page da Fazenda Vista da Serra (eventos e hospedagem em Igarapé – MG). Site estático feito com [Astro](https://astro.build), sem banco de dados e sem servidor próprio.

## Requisitos
- Node.js 22 ou mais novo (`.nvmrc`)
- Google Chrome instalado (usado pelos testes de navegador)

## Versões do site
- `main`: versão original (verde-mata e ouro, Alegreya).
- `versao-editorial`: versão inspirada no estilo "Steep" (branco, serifa grande, pílulas, cartões flutuantes) com animações suaves.

Para alternar: `git switch versao-editorial` ou `git switch main`, e depois `./iniciar.sh`. As duas versões têm o mesmo conteúdo, segurança e testes.

## Instalar e iniciar com um comando
```bash
./iniciar.sh              # instala o que faltar e abre em modo desenvolvimento (http://localhost:4321)
./iniciar.sh preview      # gera o site final e serve com os mesmos cabeçalhos da hospedagem
./iniciar.sh verificar    # lint, tipos, testes e build, como antes de publicar
./iniciar.sh instalar     # só instala
./iniciar.sh ajuda
```
O script confere se o Node.js 22+ está instalado, roda `npm ci` só quando faltam dependências ou o `package-lock.json` mudou e cria o `.env` local na primeira vez. Para usar outra porta: `PORT=4400 ./iniciar.sh preview`.

No Windows, rode pelo **Git Bash**: `bash iniciar.sh`.

## Rodar no computador (passo a passo manual)
```bash
npm ci
cp .env.example .env          # no Windows: copy .env.example .env
# edite .env: SITE_URL=http://localhost:4321 e SITE_ENV=development
npm run dev                   # http://localhost:4321
```

## Variáveis de ambiente
| Variável | Obrigatória | Exemplo | Para que serve |
|---|---|---|---|
| `SITE_URL` | Sim, no build | `https://fazendavistadaserra.com.br` | Endereço canônico, Open Graph, sitemap e robots.txt. Precisa ser https (exceto localhost). |
| `SITE_ENV` | Não (padrão `development`) | `production` | Fora de `production`, o site recebe `noindex` e o robots.txt bloqueia buscadores (homologação não aparece no Google). |

O build falha com mensagem clara se `SITE_URL` faltar ou for inválida. O site **não usa nenhuma chave secreta**.

## Verificar tudo antes de publicar
```bash
npm run verify
```
Roda, em ordem: lint, verificação de tipos, testes unitários, varredura de segredos, build de teste e testes de navegador (funcionais, segurança e acessibilidade, em desktop e celular).

Medir performance (opcional):
```bash
npm run build:teste && npm run preview
npx lighthouse http://localhost:4321/ --view
```

## Trocar ou adicionar fotos
1. Coloque a foto (JPG, PNG ou WebP, com 1.080 px ou mais de largura) em `src/assets/galeria/`.
2. Em `src/content/galeria.ts`, adicione uma linha com o nome do arquivo, um `alt` que descreva a foto (ex.: "Cerimônia ao ar livre com a Pedra Grande ao fundo") e o `foco` da miniatura (`alto`, `centro` ou `baixo`).
3. A foto de abertura é `src/assets/abertura.jpg` (enquadramento 4:3) e a do "Sobre nós" é `src/assets/sobre.jpg` (4:5). Ao trocar, atualize o `alt` em `src/pages/index.astro`.
4. `public/og-image.jpg` (1200×630) é a imagem que aparece ao compartilhar o link no WhatsApp.
5. Antes de publicar uma foto com pessoas, tenha a autorização delas (e dos responsáveis, se forem menores).

O build converte tudo para AVIF/WebP em vários tamanhos e recorta as miniaturas automaticamente.

## Editar textos e contatos
Tudo fica em `src/content/site.ts`: WhatsApp, Instagram, Airbnb, lista de eventos e capacidade. Campos vazios (e-mail, razão social, CNPJ) não aparecem no site até serem preenchidos.

## Publicar (Cloudflare Workers, grátis e sem marca d'água)
Endereço atual: https://fazenda-vista-da-serra.brenolucascostacosta.workers.dev

O site é publicado como arquivos estáticos no Cloudflare Workers (`wrangler.jsonc`), sem código de servidor. O `_headers` dentro de `dist/` aplica os cabeçalhos de segurança, e a página 404 é servida com status 404.

```bash
npx wrangler login     # uma vez, abre o navegador
rm -rf dist
SITE_URL=https://fazenda-vista-da-serra.brenolucascostacosta.workers.dev SITE_ENV=production npm run build
npx wrangler deploy
```

Sempre apague `dist/` antes do build de produção. Se o Wrangler oferecer "configurar o projeto automaticamente", recuse: ele instala um adaptador de servidor que este site não precisa.

Domínio próprio: no painel da Cloudflare, em Workers & Pages > fazenda-vista-da-serra > Settings > Domains & Routes, adicione o domínio e troque o `SITE_URL` do build. Para não expor parte do seu e-mail no endereço `workers.dev`, você pode mudar o subdomínio da conta em Workers & Pages > Account details.

Verificar o site publicado:
```bash
BASE_URL=https://fazenda-vista-da-serra.brenolucascostacosta.workers.dev npx playwright test seguranca --project=desktop
```

> Por que não a Vercel? O plano gratuito (Hobby) da Vercel proíbe uso comercial nos termos de uso.

## Backup e restauração
Não há banco de dados: o site inteiro é o código deste repositório.
- **Backup:** o repositório no GitHub (e qualquer clone) já é o backup completo. Mantenha também uma cópia das fotos originais em alta resolução.
- **Restaurar uma versão anterior publicada:** Cloudflare Pages > Deployments > escolha a versão > **Rollback to this deployment** (leva segundos).
- **Restaurar do zero:** `git clone`, `npm ci`, configure `.env` e `npm run build`. A pasta `dist/` pode ser publicada em qualquer hospedagem estática.

Teste de restauração feito em 15/12/2026: `rm -rf node_modules dist && npm ci && npm run verify` reconstruiu e validou o site sem erros.

## Estrutura
```
src/
  content/      textos, contatos e lista de fotos (edite aqui)
  components/   seções e partes da página
  lib/          lógica pura (formatação, validação), com testes unitários
  scripts/      consentimento de cookies (mapa)
  styles/       design tokens e estilos globais
  pages/        rotas: /, /privacidade/, /termos/, 404, sitemap.xml, robots.txt
public/_headers cabeçalhos de segurança e cache
scripts/        servidor local de homologação (aplica _headers, Brotli e 404)
tests/          unit (Vitest) e e2e (Playwright + axe-core)
docs/           plano, resposta a incidentes
```
