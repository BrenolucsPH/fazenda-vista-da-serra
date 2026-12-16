# Relatório final: Fazenda Vista da Serra

Data: 15/12/2026. Todas as medições e testes abaixo foram executados nesta data, neste repositório.

## 1. Resumo

Landing page estática (Astro/SSG) com as seções Início, O espaço, Fotos (8 fotos reais do Instagram oficial, com carregamento sob demanda, skeleton e ampliação), Sobre nós e Contato (pedido de orçamento que monta a mensagem e abre o WhatsApp), mais Política de Privacidade, Termos de Uso e 404. Cabeçalhos de segurança, CSP sem `'unsafe-inline'`, consentimento para o mapa do Google, 29 testes unitários e 76 de navegador, Lighthouse mobile: home 98/100/100/100 (LCP 2,3 s), páginas de texto 100/100/100/100.
Ficou de fora: **logo**, **razão social/CNPJ/nome do encarregado** (não informados), a **publicação em domínio real** (precisa da conta do proprietário) e o **monitoramento de usuários reais** (PERF-25), que exigiria um serviço de terceiros com consentimento.

**Decisão de arquitetura:** o documento pede banco de dados, autenticação, CORS e limite de requisições, mas o site não tem login, painel nem formulário que precise de servidor. Por isso foi feito como site 100% estático. Isso remove por construção as classes de ataque de SQL injection, IDOR, CSRF, sequestro de sessão e força bruta, e é a opção "mais simples e segura" que o próprio documento manda escolher. As regras que dependem de servidor estão como "Não se aplica", com justificativa.

## 2. Tabela de conformidade

Legenda das evidências: `e2e:` = teste em `tests/e2e/`, `unit:` = `tests/unit/contato.test.ts`, `LH` = relatórios em `lighthouse/`.

### Design (DES)
| Código | Status | Evidência | Observação |
|---|---|---|---|
| DES-01 | Atendida | `src/styles/tokens.css` | Cores sólidas. O único gradiente é o brilho branco translúcido do skeleton. |
| DES-02 | Atendida | `tokens.css`, seção 5 abaixo (contrastes) | Fundo claro cinza-sálvia, um único destaque (ouro velho #825E27). |
| DES-03 | Atendida | `grep -r backdrop-filter src` sem resultado | Cartões com fundo sólido e borda de 1px. |
| DES-04 | Atendida | `Cabecalho.astro`, `PreferenciasPrivacidade.astro` | Sombra só no menu móvel e no diálogo: blur 8px, opacidade 10% e 12%. |
| DES-05 | Atendida | Todas as páginas | Nenhum eyebrow. |
| DES-06 | Atendida | n/a | Nenhum indicador "ao vivo". |
| DES-07 | Atendida | `Contato.astro` | Tipos de evento como botões de rádio simples, sem chips coloridos. |
| DES-08 | Atendida | `index.astro` (Casa para temporada) | Números grandes com rótulo curto, sem ícones. |
| DES-09 | Não se aplica | n/a | Não há indicadores de variação. |
| DES-10 | Atendida | Interface inteira | Sem emoji (os emojis da bio do Instagram não foram copiados). |
| DES-11 | Atendida | n/a | Sem ícone de brilho. |
| DES-12 | Não se aplica | n/a | Sem gráficos. |
| DES-13 | Não se aplica | n/a | Sem gráficos. |
| DES-14 | Não se aplica | n/a | Sem gráficos. Títulos de seção são específicos ("Fotos da fazenda", "Casa para temporada"). |
| DES-15 | Não se aplica | n/a | Sem sparklines. |
| DES-16 | Atendida | n/a | Sem "Bem-vindo". O H1 é o nome do lugar e a frase diz o que ele é. |
| DES-17 | Atendida | n/a | Sem faixas coloridas em cards. |
| DES-18 | Atendida | `Cabecalho.astro`, e2e: "todo link interno de âncora..." | Menu no topo com 4 itens, todos levam a seções reais. |
| DES-19 | Atendida | e2e: galeria, formulário, mapa, preferências | Os testes acharam um bug real: o botão "Mostrar mais fotos" continuava visível sem função depois de carregar tudo (`display` da classe anulava `hidden`). Corrigido em `global.css`. |
| DES-20 | Atendida | n/a | Sem blocos de "insight". |
| DES-21 | Atendida | `src/styles/tokens.css` | Marca #23362B, ação #825E27, 9 neutros, erro/aviso/sucesso usados só com esse significado. |
| DES-22 | Atendida | `tokens.css` | Alegreya + Alegreya Sans; 5 tamanhos; corpo 19px (legendas e rodapé 16px). |
| DES-23 | Atendida | `tokens.css`, `Icone.astro` | Espaçamento em múltiplos de 4px, raio único 6px, ícones lineares de traço 1,75. |
| DES-24 | Atendida | `galeria.ts`, `index.astro`, `LICENSES.md` | Sem lorem ipsum. Textos só com fatos das fontes oficiais. Fotos reais do Instagram oficial, com uso autorizado pelo proprietário em 15/12/2026. O campo `exemplo` continua disponível para marcar imagens ilustrativas, se um dia forem usadas. |
| DES-25 | Atendida | n/a | Sem modo escuro (não pedido). |
| DES-26 | Atendida | Revisão visual em 360px e 1280px (navegador) | Removidos: uma promessa de serviço sem fonte ("acompanha você do primeiro contato..."), separadores " · " e " — ", raio extra do foco e rótulo duplicado na lista de números. |

### UX
| Código | Status | Evidência | Observação |
|---|---|---|---|
| UX-01 | Atendida | `Cabecalho.astro` | 4 itens de menu + 1 ação principal. |
| UX-02 | Atendida | `galeria.ts` (`FOTOS_POR_BLOCO = 6`), `formatarTelefoneBR` | Fotos em blocos de 6; listas de 5 itens; telefone exibido como (31) 99487-0018. |
| UX-03 | Atendida | `Cabecalho.astro` | "O espaço" no início, "Contato" e a ação "Falar no WhatsApp" no fim. |
| UX-04 | Atendida | Páginas | Um botão ouro por seção (início: "Pedir orçamento"; contato: "Enviar pelo WhatsApp"). O cabeçalho é uma região à parte. |
| UX-05 | Atendida | e2e: "alvos de toque de pelo menos 44x44 px" | Barra fixa com o WhatsApp na zona do polegar no celular. Não há ações destrutivas. |
| UX-06 | Atendida | `Cabecalho.astro` | Nome/logo no topo à esquerda leva à página inicial; menu padrão (hambúrguer no celular). |
| UX-07 | Atendida | `Contato.astro` | Mensagem já redigida, data mínima = hoje (fuso de SP), tipos prontos. Não há campos de nome/endereço, então autocomplete e CEP não se aplicam. |
| UX-08 | Atendida | unit: "convidados", "telefone" | Aceita "1.200 pessoas", " 120 ", "cerca de 80"; exibe padronizado. |
| UX-09 | Atendida | Revisão visual | Uma tarefa por seção, textos curtos. |
| UX-10 | Atendida | `docs/PLANO.md` | Formulário com 1 campo obrigatório e 2 opcionais; nenhum dado vai para servidor. |
| UX-11 | Atendida | `Contato.astro` | Rótulos colados aos campos; espaçamento por tokens. |
| UX-12 | Atendida | `global.css` (`.botao-*`, `.link-texto`) | Ações iguais com aparência igual. |
| UX-13 | Atendida | `index.astro` (`.painel`), `Mapa.astro` | Eventos e hospedagem num painel único dividido; prévia da mensagem em fundo próprio. |
| UX-14 | Atendida | `global.css` (`.skeleton`), LH | Skeleton em fotos e mapa, lazy loading, transições de 160ms, `prefers-reduced-motion` respeitado. |
| UX-15 | Atendida | e2e: "dados válidos abrem o WhatsApp..." | Confirmação positiva com link de reserva caso o WhatsApp não abra. |
| UX-16 | Atendida | `Contato.astro` | "Leva menos de 1 minuto". |
| UX-17 | Não se aplica | n/a | Sem cadastro, carrinho ou fluxo longo. Lembretes por e-mail não existem. |
| UX-18 | Atendida | e2e: "Mostrando 12 de 12 fotos" | Progresso da galeria visível. |
| UX-19 | Atendida | e2e: formulário, 404, falha de foto | Validação ao sair do campo, mensagens que dizem como resolver, estados de vazio e erro, 404 útil. Um problema real foi achado e corrigido: a mensagem de erro que aparecia ao sair do campo empurrava o botão e o toque em "Enviar" se perdia. O espaço agora é reservado. |
| UX-20 | Atendida | e2e: galeria, mapa, formulário | Galeria: carregando (skeleton), vazio (mensagem com link do Instagram), erro (por foto) e sucesso. Mapa: desligado, carregando, erro (15s) e carregado. Foco vai ao primeiro campo com erro. |

### Performance (PERF)
| Código | Status | Evidência | Observação |
|---|---|---|---|
| PERF-01 | Atendida | `dist/index.html` (`<picture>` com AVIF/WebP, `width`/`height`, `srcset`) | Miniaturas recortadas em 3:2 no build e `sizes` com a largura real exibida: o navegador baixa só os pixels que aparecem. |
| PERF-02 | Atendida | `index.astro` | Imagem principal `loading="eager"` e `fetchpriority="high"`; demais `lazy`. Fotos extras só baixam ao clicar (e2e). |
| PERF-03 | Não se aplica | n/a | Sem busca nem autocomplete. |
| PERF-04 | Não se aplica | n/a | Nenhuma ação envia dados ao servidor. |
| PERF-05 | Atendida | `dist/_astro/*.js` | JS dividido por componente, módulos `defer` por padrão, nenhum script de terceiros; mapa só após consentimento. |
| PERF-06 | Atendida | `astro.config.mjs` (`output: "static"`) | Todo o HTML é gerado no build. |
| PERF-07 | Não se aplica | n/a | 12 fotos. |
| PERF-08 | Atendida | `Base.astro` | Fontes auto-hospedadas, 3 pesos, `font-display: swap`, as 2 principais pré-carregadas. |
| PERF-09 | Não se aplica | n/a | Sem API. |
| PERF-10 | Não se aplica | n/a | O site não tem chat nem texto gerado automaticamente. |
| PERF-11 | Atendida | `package.json` | Dependências de produção: só `astro` e as 2 fontes. |
| PERF-12 | Não se aplica | n/a | Sem API. |
| PERF-13 | Não se aplica | n/a | Sem banco. |
| PERF-14 | Não se aplica | n/a | Sem banco. |
| PERF-15 | Não se aplica | n/a | Sem banco. |
| PERF-16 | Não se aplica | n/a | Sem banco. |
| PERF-17 | Atendida | `Mapa.astro` | Única integração em tempo de execução (mapa) tem limite de 15s e alternativa ("Abra no Google Maps"). Não há nova tentativa automática: o visitante decide. |
| PERF-18 | Não se aplica | n/a | Sem tarefas lentas. |
| PERF-19 | Não se aplica | n/a | Sem consultas. |
| PERF-20 | Atendida | e2e: "compressão e cache longo..." | Testado no servidor local que imita a hospedagem; a Cloudflare aplica Brotli automaticamente. Reconfirmar após publicar. |
| PERF-21 | Atendida | `public/_headers` | `/_astro/*` com `max-age=31536000, immutable` e hash no nome. |
| PERF-22 | Atendida | README (Cloudflare Pages) | A CDN já vem com a hospedagem escolhida. |
| PERF-23 | Não se aplica | n/a | Sem banco. |
| PERF-24 | Não se aplica | n/a | CDN gerenciada. |
| PERF-25 | Não atendida | n/a | Exige um coletor de métricas de usuários reais (ex.: Cloudflare Web Analytics, sem cookies). Pela regra LGPD-04 isso só pode entrar com consentimento e com atualização da política. Recomendo ativar depois de publicar; deixei de fora para não carregar terceiros sem aceite. |
| PERF-26 | Atendida | `lighthouse/antes-*.json`, `lighthouse/depois-*.json`, seção 6 | Medido antes e depois. |
| PERF-27 | Não se aplica | n/a | Sem back-end. |
| PERF-28 | Atendida (emulado) | LH (4G lento simulado: 150ms RTT, 1,6 Mbps, CPU 4×); e2e no perfil Pixel 7 | Não testado em aparelho físico. |

### Segurança (SEG)
| Código | Status | Evidência | Observação |
|---|---|---|---|
| SEG-01 | Não se aplica | n/a | Sem login nem administradores no site. Proteja com 2FA as contas de Cloudflare, GitHub e domínio (seção 8). |
| SEG-02 | Não se aplica | n/a | Não há senhas. |
| SEG-03 | Não se aplica | n/a | Não há rotas de admin. |
| SEG-04 | Não se aplica | n/a | Não há redefinição de senha. |
| SEG-05 | Não se aplica | e2e: "nenhuma requisição a terceiros..." (`cookies() == []`) | O site não grava cookies. |
| SEG-06 | Não se aplica | e2e: "métodos de escrita são recusados" | Nenhuma ação altera dados no servidor; POST/PUT/DELETE recebem 405 no servidor local. |
| SEG-07 | Não se aplica | n/a | Não há recursos por usuário. |
| SEG-08 | Não se aplica | n/a | Sem banco. |
| SEG-09 | Não se aplica | n/a | Sem SQL. |
| SEG-10 | Não se aplica | `src/lib/contato.ts`, unit | Não há servidor recebendo formulário. Mesmo assim, validação com lista de valores permitidos e limites, e o texto é codificado no link (unit: "sem injeção de parâmetros"). |
| SEG-11 | Atendida | e2e: "a CSP bloqueia script injetado", "não são refletidos"; regra de lint contra `innerHTML` | CSP `script-src 'self'` sem `unsafe-inline`; JSON-LD com `<` escapado; DOM montado com `textContent`. |
| SEG-12 | Não se aplica | n/a | Sem upload. |
| SEG-13 | Não se aplica | n/a | Sem pagamento. |
| SEG-14 | Atendida | `npm run secrets` | O site não usa nenhuma chave. |
| SEG-15 | Atendida | `astro.config.mjs`, `.gitignore`, `.env.example` | Build falha se `SITE_URL`/`SITE_ENV` estiverem ausentes ou inválidas. |
| SEG-16 | Atendida | `npm run secrets` (secretlint, preset recommend): nenhum achado | gitleaks/trufflehog não estão instalados nesta máquina; usei secretlint em todos os arquivos versionados. O histórico tem só os commits desta entrega, com os mesmos arquivos. |
| SEG-17 | Não se aplica | n/a | Nenhuma chave existe nem foi exposta. |
| SEG-18 | Atendida | `astro.config.mjs` (`sourcemap: false`, `devToolbar` desligada) | Site estático; não há modo debug em produção. |
| SEG-19 | Atendida | `public/_headers` (HSTS 2 anos), README | `*.pages.dev` já é só HTTPS. Em domínio próprio, ative "Always Use HTTPS" na Cloudflare (seção 8). |
| SEG-20 | Atendida | `public/_headers` | Nenhum cabeçalho CORS é emitido (só a mesma origem); `Cross-Origin-Resource-Policy: same-origin`. |
| SEG-21 | Atendida | e2e: "cabeçalhos de segurança presentes" | CSP, nosniff, Referrer-Policy, Permissions-Policy, frame-ancestors, X-Frame-Options, HSTS, COOP. |
| SEG-22 | Não se aplica | n/a | Sem login, formulário de servidor ou endpoint caro. A Cloudflare já protege contra DDoS. |
| SEG-23 | Parcial | n/a | Sem back-end não há logins ou acessos negados para registrar. Alterações de conta ficam no Audit Log da Cloudflare e do GitHub; ative alertas por e-mail lá (seção 8). |
| SEG-24 | Atendida | `npm audit`: 0 vulnerabilidades; `package-lock.json` | Havia 4 moderadas (`css-what` via `svgo`, só no build); corrigidas com `overrides` para versões sem falha. |
| SEG-25 | Atendida | e2e: 9 caminhos sensíveis retornam 404; `find dist -name "*.map"` vazio | Testado no servidor local; reexecutar contra o domínio real com `BASE_URL=... npx playwright test seguranca`. |
| SEG-26 | Atendida | Seção 3 | Revisão regra a regra feita nesta tabela. |
| SEG-27 | Atendida | Seção 3, `tests/e2e/seguranca.spec.ts` | |

### LGPD
| Código | Status | Evidência | Observação |
|---|---|---|---|
| LGPD-01 | Atendida (modelo) | `/privacidade/`, `/termos/`, rodapé | **Precisa de revisão jurídica.** Não há cadastro para linkar. |
| LGPD-02 | Não se aplica | n/a | Não há cadastro nem coleta pelo site. A escolha sobre o mapa é guardada com data, hora e versão (`consentimento.ts`), só no navegador do visitante. |
| LGPD-03 | Atendida (adaptada) | e2e: "mapa só carrega após aceite..." | Não há banner na primeira visita porque nada opcional carrega sem pedido. O consentimento é pedido no ponto de uso (mapa) e nas "Preferências de cookies" do rodapé, com "Recusar" e "Permitir" no mesmo estilo e tamanho. Um banner para um site sem cookies opcionais seria ruído (UX-10). |
| LGPD-04 | Atendida | e2e: "nenhuma requisição a terceiros antes do consentimento" | Zero requisições externas e zero cookies antes do aceite. |
| LGPD-05 | Não se aplica | n/a | Sem marketing. |
| LGPD-06 | Não se aplica | n/a | Sem e-mail de marketing. |
| LGPD-07 | Atendida | Seção 4 | Cada campo tem finalidade registrada. Não há nome, e-mail, telefone ou CPF. |
| LGPD-08 | Não se aplica (site) | Seção 4 | O site não armazena dados. Prazos das conversas de WhatsApp/Instagram estão na política; a exclusão nesses apps é tarefa operacional do proprietário. |
| LGPD-09 | Atendida | `/privacidade/` (Seus direitos) | Pedido pelo canal de privacidade, resposta em até 15 dias. |
| LGPD-10 | Parcial | `/privacidade/` | Existe canal (WhatsApp, ou e-mail se preenchido em `site.ts`), mas o nome do encarregado não foi informado. |
| LGPD-11 | Atendida (modelo) | `docs/INCIDENTES.md` | Preencher responsáveis. |
| LGPD-12 | Atendida | `/privacidade/` (Crianças), `LICENSES.md` | O site não coleta dados de crianças; orçamento de 15 anos feito pelos responsáveis. Nenhuma foto mostra convidados identificáveis, em especial a debutante de uma festa de 15 anos. |
| LGPD-13 | Atendida | `/privacidade/` (transferência internacional) | Cloudflare, Meta, Google e Airbnb listados. |

### Consumidor (CDC)
| Código | Status | Evidência | Observação |
|---|---|---|---|
| CDC-01 | Não se aplica | `site.ts` (`controlador`) | Sem venda no site. Os campos de razão social e CNPJ já aparecem no rodapé quando preenchidos (recomendado). |
| CDC-02 | Não se aplica | n/a | Sem venda. Reservas pelo Airbnb seguem a política da plataforma (Termos). |
| CDC-03 | Não se aplica | n/a | Sem assinatura. |
| CDC-04 | Não se aplica | n/a | Sem renovação. |
| CDC-05 | Não se aplica | n/a | Sem preços. |
| CDC-06 | Atendida | n/a | Sem cronômetros nem escassez. |
| CDC-07 | Atendida | n/a | Nenhuma avaliação ou depoimento exibido (a nota do Airbnb não foi copiada). |

### Direitos autorais (IP)
| Código | Status | Evidência | Observação |
|---|---|---|---|
| IP-01 | Atendida | `LICENSES.md` | Fontes OFL. Fotos do Instagram oficial da fazenda, uso autorizado pelo proprietário; publicações em colaboração com outras contas ficaram de fora. |
| IP-02 | Atendida | n/a | Nenhum logo de terceiros. Nem o avatar do Linktree foi copiado. |
| IP-03 | Atendida | `LICENSES.md` | Sem GPL/AGPL. LGPL (libvips) e MPL (lightningcss) só no build, não distribuídos. |

### Acessibilidade (A11Y)
| Código | Status | Evidência | Observação |
|---|---|---|---|
| A11Y-01 | Atendida | Seção 5; e2e axe (wcag2aa) | Menor contraste de texto: 5,68:1. Borda de campo: 4,35:1. |
| A11Y-02 | Atendida | axe; `galeria.ts`, `index.astro` | Ícones com `aria-hidden`; imagens com alt descritivo. |
| A11Y-03 | Atendida | e2e: "pular para o conteúdo", "ampliação... devolve o foco" | Foco visível (contorno ouro 3px), diálogos nativos com Esc, sem armadilha. |
| A11Y-04 | Atendida | axe em 4 páginas + estados abertos | `lang="pt-BR"`, rótulos, `aria-invalid` e `aria-describedby` nos erros, confirmação com `role="status"`. |
| A11Y-05 | Atendida | `global.css` | Erros têm texto e borda mais grossa, não só cor; `prefers-reduced-motion` desliga animações. |

### Extras (EXT)
| Código | Status | Evidência | Observação |
|---|---|---|---|
| EXT-01 | Atendida | `npm run verify` | Lint + tipos + 29 unit + 76 e2e. Fluxos de cadastro, login, pagamento e exclusão não existem. |
| EXT-02 | Atendida (adaptada) | README (Backup e restauração) | Sem banco: o backup é o repositório. Restauração testada: `rm -rf node_modules dist && npm ci && npm run verify` passou. |
| EXT-03 | Atendida | `astro.config.mjs`, `robots.txt.ts`, README | development / preview (homologação com `noindex`) / production. Não há chaves. |
| EXT-04 | Atendida | e2e: "sem rolagem horizontal em 360/768/1280px" | Mobile-first. |
| EXT-05 | Atendida | LH SEO 100 (build de produção); e2e SEO e 404 | Título e descrição por página, 1 H1, sitemap.xml, robots.txt, Open Graph, 404 com status 404. |
| EXT-06 | Atendida | unit | pt-BR, dd/mm/aaaa, fuso America/Sao_Paulo, telefone validado. Não há moeda, CPF, CNPJ ou CEP no site. |
| EXT-07 | Não se aplica | n/a | O site não envia e-mail. |
| EXT-08 | Parcial | n/a | Sem back-end não há logs próprios. Rastreamento de erros no navegador exigiria serviço de terceiros com consentimento; não incluído. |
| EXT-09 | Atendida | e2e: "foto que falha..."; `Mapa.astro` | Foto, ampliação e mapa têm mensagem clara de falha; o WhatsApp tem link alternativo. |
| EXT-10 | Não se aplica | n/a | O site não usa esse tipo de recurso. |
| EXT-11 | Atendida | `README.md`, `.env.example`, `LICENSES.md` | |
| EXT-12 | Atendida | `git log`, `.gitignore`, secretlint | Commits pequenos; `.env` ignorado. |

## 3. Relatório de falhas de segurança (SEG-26 e SEG-27)

### Falhas encontradas
| Falha | Severidade | Como reproduzir | Correção | Status |
|---|---|---|---|---|
| `css-what` vulnerável (3 advisories) na cadeia `astro > svgo` | Média (só no build, com entrada própria) | `npm audit` antes da correção | `overrides` em `package.json` (css-what ^8.1.0, css-select ^7.0.0) | Corrigida (`npm audit`: 0) |

Nenhuma falha crítica ou alta encontrada.

### Tentativas de quebra (SEG-27)
| O que foi tentado | Resultado | Evidência | Severidade se falhasse | Correção aplicada |
|---|---|---|---|---|
| Injetar `<script>` no DOM em tempo de execução | Passou (bloqueado pela CSP, violação registrada) | e2e: "a CSP bloqueia script injetado" | Alta | n/a |
| XSS refletido via `?q=`, `?text=` e `#` | Passou (nada refletido, nenhum alert) | e2e: "parâmetros na URL não são refletidos" | Alta | n/a |
| Alterar o valor do rádio para `<img src=x onerror=...>` e enviar | Passou (recusado pela lista permitida) | e2e: "tipo fora da lista é recusado" | Média | n/a |
| Injetar parâmetros no link do WhatsApp (`a&phone=000#x`) | Passou (texto codificado) | unit: "sem injeção de parâmetros" | Média | n/a |
| Acessar `.env`, `.git/config`, `_headers`, `package.json`, código-fonte, travessia `../` e `%2e%2e` | Passou (404) | e2e: 9 testes "arquivo sensível não é servido" | Alta | n/a |
| Listagem de diretório (`/_astro/`) | Passou (404) | idem | Média | n/a |
| POST/PUT/DELETE na página | Passou (405) | e2e: "métodos de escrita são recusados" | Baixa | n/a |
| Clickjacking (embutir em iframe) | Passou (`frame-ancestors 'none'`, `X-Frame-Options: DENY`) | e2e: cabeçalhos | Média | n/a |
| Tabnabbing por links `target=_blank` | Passou (todos com `noopener`) | e2e: "links externos abrem com noopener" | Baixa | n/a |
| Rastreadores antes do consentimento | Passou (0 requisições externas, 0 cookies) | e2e: LGPD-04 | Alta (LGPD) | n/a |
| SQL injection, rota admin sem permissão, IDOR, CSRF, força bruta de login, upload proibido, alterar preço | Não testado: não se aplica | O site não tem banco, admin, contas, sessão, upload nem preços | n/a | n/a |

Limite destes testes: rodaram contra `scripts/serve.mjs`, que aplica o mesmo `_headers` da hospedagem. Depois de publicar, rode `BASE_URL=https://seu-dominio npx playwright test seguranca` para confirmar no ambiente real.

## 4. Mapa de dados pessoais

| Campo | Finalidade | Base legal | Prazo de guarda | Onde fica |
|---|---|---|---|---|
| Tipo de celebração, data aproximada, nº de convidados | Montar o texto da mensagem de orçamento | Procedimentos preliminares a contrato, a pedido do titular (art. 7º, V) | Não é guardado pelo site; some ao fechar a página | Memória do navegador do visitante; vai ao WhatsApp só se ele enviar |
| Escolha sobre o mapa (aceitou/recusou, data, versão) | Lembrar o consentimento | Estritamente necessário / cumprimento da LGPD | Até o visitante mudar a escolha ou limpar o navegador | `localStorage` do visitante |
| IP e dados do navegador (cookies do Google) | Exibir o mapa | Consentimento (art. 7º, I) | Política do Google | Google, só após aceite |
| IP e dados técnicos de acesso | Entregar o site e protegê-lo | Legítimo interesse (art. 7º, IX) | Política da Cloudflare | Cloudflare |
| Nome, telefone e conversa (WhatsApp/Instagram) | Atender o pedido e organizar o evento | Procedimentos preliminares e execução de contrato (art. 7º, V) | Durante o atendimento; se houver contrato, prazo legal de guarda de documentos | Apps da Meta, fora do site |

## 5. Contrastes (WCAG 2.1)
| Par | Contraste |
|---|---|
| Texto principal (#1a1f1b) sobre fundo (#f6f7f5) | 15,56:1 |
| Títulos verde-mata (#23362b) sobre fundo | 11,96:1 |
| Texto secundário (#565f55) sobre fundo | 6,18:1 |
| Texto secundário sobre #eceeea (prévia) | 5,68:1 |
| Texto branco sobre botão ouro (#825e27) | 5,87:1 |
| Botão ouro e contorno de foco sobre fundo | 5,46:1 |
| Borda de campo (#727c70) sobre branco | 4,35:1 |
| Erro (#b42318) / Sucesso (#2f6b3a) sobre fundo | 6,12:1 / 5,95:1 |
| Rodapé #dce1db / #c2c9c1 sobre verde-mata | 9,69:1 / 7,60:1 |

## 6. Performance: antes e depois

Ferramenta: Lighthouse 13.8 (Chrome headless), perfil **mobile**, throttling simulado (150ms RTT, 1,6 Mbps, CPU 4×), servidor local com Brotli e os cabeçalhos de produção.

| Página | Medição | Desempenho | Acessib. | Boas práticas | SEO | LCP | CLS | TBT | Peso |
|---|---|---|---|---|---|---|---|---|---|
| Início | Antes | 100 | 100 | 100 | 69* | 1,4 s | 0,016 | 30 ms | 123 KiB |
| Início | Depois | 100 | 100 | 100 | 100 | 1,3 s | 0,001 | 0 ms | 123 KiB |
| Privacidade | Antes | 98 | 100 | 100 | 66* | 0,9 s | 0,089 | 0 ms | 87 KiB |
| Privacidade | Depois | 100 | 100 | 100 | 100 | 0,9 s | 0 | 0 ms | 87 KiB |
| Termos | Depois | 100 | 100 | 100 | 100 | 0,9 s | 0 | 0 ms | 86 KiB |
| Início com fotos reais | Antes da otimização | 95 | 100 | 100 | 100 | 2,9 s | 0,001 | 0 ms | 545 KiB |
| Início com fotos reais | Depois (2 rodadas iguais) | 98 | 100 | 100 | 100 | 2,3 s | 0,001 | 0 ms | 415 KiB |

\* "Antes" foi medido no build de desenvolvimento, que tem `noindex` de propósito (homologação). O "depois" é o build de produção (`SITE_ENV=production`).

Com as fotos reais, a medição apontou LCP de 2,9 s (acima da meta). Causas: a foto de abertura era vertical (4:5), exibida num quadro 4:3, com quase metade dos pixels baixados e cortados; as miniaturas também eram verticais cortadas em 3:2; e o `sizes` declarava `100vw` em vez da largura real (tela menos margens), fazendo o celular escolher a versão de 960 px. Correções: abertura recortada em 4:3, miniaturas recortadas em 3:2 no build (`fit="cover"`), AVIF com qualidade 60 e `sizes` com a largura real. Resultado: LCP 2,3 s, 415 KiB. As miniaturas ainda começam a baixar cedo no celular porque o Chrome antecipa imagens `lazy` a menos de ~1.250 px da tela; ficou dentro da meta, então não adicionei JavaScript para controlar isso.

O que a medição apontou na primeira versão: o CLS de 0,089 vinha da troca de fonte. As 2 fontes principais passaram a ser pré-carregadas (`Base.astro`), e o CLS caiu para 0. Aviso restante: "CSS bloqueante, ~200 ms". É uma troca consciente: embutir o CSS crítico no HTML exigiria `'unsafe-inline'` ou hashes na CSP, e o desempenho já está em 100. INP não é medido em laboratório; o TBT de 0 ms é o indicador equivalente, e a meta de 200 ms deve ser confirmada com dados reais (PERF-25).

## 7. Suposições feitas por falta de informação
1. **Conteúdo:** os textos usam só fatos do Instagram oficial, do Linktree, do anúncio no Airbnb (capacidade e comodidades informadas pelo anfitrião) e do Google Maps, consultados em 15/12/2026. Não inventei histórico, capacidade de convidados do salão, preços nem depoimentos.
2. **Cores:** como a marca não foi informada, usei o ouro velho #825E27 (cor de tema do Linktree oficial) como cor de ação e propus o verde-mata #23362B.
3. **Logo:** não fornecido; o nome é escrito na fonte Alegreya.
4. **Fotos:** usei as fotos do Instagram oficial depois da sua confirmação de direitos (15/12/2026). Sem login, o Instagram mostra só as publicações recentes; as 8 fotos vêm de dois carrosséis da própria conta. Excluí as que mostram convidados identificáveis e as publicações em colaboração com outras contas.
5. **Contato:** o canal principal é o WhatsApp (31) 99487-0018, do Linktree oficial. Não há formulário com servidor: a mensagem é montada no navegador e enviada pelo WhatsApp do visitante.
6. **Hospedagem:** Cloudflare Pages (grátis, uso comercial, sem marca d'água). A Vercel foi descartada porque o plano grátis proíbe uso comercial.
7. **Canal de privacidade:** o WhatsApp, até ser informado um e-mail específico.

## 8. O que você precisa fazer
1. **Mais fotos (opcional):** se quiser mais fotos ou versões em alta resolução (as do Instagram têm 1080 px), envie os arquivos originais e siga "Trocar ou adicionar fotos" no README. Se uma foto tiver pessoas, tenha a autorização delas.
2. **Dados legais:** preencha em `src/content/site.ts` a razão social, o CNPJ e, se houver, um e-mail de privacidade; preencha os responsáveis em `docs/INCIDENTES.md`.
3. **Revisão jurídica:** Política de Privacidade, Termos de Uso e plano de incidentes são modelos e precisam ser revisados por advogado antes de publicar.
4. **Publicar:** criar a conta na Cloudflare, conectar o repositório e definir `SITE_URL` e `SITE_ENV` (passo a passo no README). Em domínio próprio, ativar "Always Use HTTPS".
5. **Proteger as contas:** ativar 2FA na Cloudflare, no GitHub, no registro do domínio, no WhatsApp Business e no Instagram, e ligar os alertas de auditoria.
6. **Depois de publicar:** rodar `BASE_URL=https://seu-dominio npx playwright test seguranca` e um Lighthouse no domínio real.
7. **Opcional (PERF-25):** se quiser métricas reais de velocidade, ativar o Cloudflare Web Analytics. Antes, adicione a categoria "estatísticas" nas preferências de cookies e na política.
8. **Chaves a trocar:** nenhuma. O projeto não usa chaves e nenhuma foi exposta.
9. **DNS de e-mail (SPF/DKIM/DMARC):** não necessário, o site não envia e-mail.
10. **Teste de invasão:** não necessário, não há pagamento.

## 9. Versão editorial (branch `versao-editorial`)

Segunda versão visual, feita a pedido, com o estilo "Steep" (Refero Styles) como referência e animações suaves. O conteúdo, as fotos, a lógica, a segurança e a privacidade são os mesmos da versão do `main`. Só mudam o visual e o movimento.

**Adaptação da referência**
| Steep | Nesta versão |
|---|---|
| Signifier (comercial) e Söhne (comercial) | Newsreader 400 e Instrument Sans variável (ambas OFL) |
| Canvas branco, cartões #f2f2f3, faixas #fafafb, tinta #17191c | Iguais |
| Pêssego #fbe1d1 com marrom #5d2a1a, uma vez por página | Usado só no cartão "Peça um orçamento" |
| Cinza de apoio #777b86 | Trocado por #61656e: o original tem 4,23:1 sobre branco e reprova no AA (A11Y-01) |
| Colagem de cartões de produto flutuando ao redor do título | Fotos da fazenda e dados reais (capacidade, localização) flutuando ao redor do título |
| Sombra dos cartões flutuantes com desfoque de 25px | Desfoque de até 8px e opacidade até 12% (DES-04) |
| Setas "→" nos links e palavra em itálico no título | Não usadas: são marcas típicas de página genérica (DES-26) |

**Movimento**
- Entrada da página: título, texto e botões sobem em sequência. Os cartões flutuantes assentam vindos de leve rotação. A foto principal abre o recorte sem fade, para ser pintada desde o primeiro quadro e o LCP ser medido de verdade.
- Ao rolar: paralaxe leve dos cartões da abertura; títulos, cartões e fotos revelados ao entrar na tela; foto do "Sobre nós" que abre o recorte; cabeçalho que ganha fundo e linha.
- Interação: sublinhado que cresce nos links, fotos que sobem no hover, ampliação de foto e diálogo de cookies que abrem e fecham com fade, troca de foto com fade, menu móvel que se abre suavemente, opções do formulário em pílula.
- Técnica: só `transform`, `opacity` e `clip-path` (CLS 0). Animações ligadas à rolagem em CSS nativo (`animation-timeline`), sem biblioteca e sem JavaScript. Em navegadores sem suporte, o conteúdo aparece parado e completo.
- Acessibilidade: com "reduzir movimento" ligado no sistema, nada se move (teste automatizado). Não há movimento contínuo que dure mais de 5 s sem ação da pessoa (WCAG 2.2.2), exceto o brilho do skeleton, que só existe enquanto a imagem carrega.

**Regras afetadas**
| Código | Status | Observação |
|---|---|---|
| DES-21 | Atendida | Marca em tinta #17191c com pêssego; a ação principal é a pílula de tinta, de alto contraste com o branco. |
| DES-22 | Atendida | 2 famílias, 5 tamanhos (16, 18, 26, 38–64 e 48–88 px). |
| DES-23 | Parcial | Dois raios: 20px para superfícies (cartões, fotos, campos) e pílula para botões e opções. A referência pedida usa essa dupla como assinatura; um raio único descaracterizaria o estilo. |
| DES-04 | Atendida | Sombras com desfoque de até 8px e opacidade de até 12%. |
| DES-07 | Atendida | Opções do formulário em pílula, todas no mesmo estilo neutro; só a escolhida fica preenchida. |
| UX-14 | Atendida | Respostas em até 450ms; entrada da página em ~1,2 s; tudo respeita `prefers-reduced-motion`. |
| A11Y-01 | Atendida | Menor contraste de texto 5,22:1 (#61656e sobre #f2f2f3); marrom sobre pêssego 9,27:1; texto secundário no pêssego 5,86:1. |
| A11Y-05 | Atendida | Teste "com 'reduzir movimento', nada se move" em `tests/e2e/acessibilidade.spec.ts`. |

**Medições** (Lighthouse 13.8, celular, 4G lento simulado, build de produção)
| Página | Desempenho | Acessib. | Boas práticas | SEO | LCP | CLS | Peso |
|---|---|---|---|---|---|---|---|
| Início, 1ª tentativa (foto com fade) | 100 | 100 | 100 | 100 | 0,9 s* | 0 | 357 KiB |
| Início, final (foto com recorte) | 98–99 | 100 | 100 | 100 | 2,3 s | 0 | 357 KiB |
| Privacidade | 100 | 100 | 100 | 100 | 0,9 s | 0 | 68 KiB |

\* Valor enganoso: o Chrome ignora elementos com opacidade 0, então o LCP apontou o logo do cabeçalho em vez da foto. A entrada da foto foi trocada para recorte sem fade, e o LCP passou a medir a foto de verdade (2,3 s, dentro da meta de 2,5 s).

**Testes:** 29 unitários e 78 de navegador passam (os mesmos da versão do `main`, mais o teste de "reduzir movimento" em desktop e celular). O axe agora espera as animações de entrada terminarem antes de medir contraste, porque durante o fade o texto está, por definição, semitransparente.
