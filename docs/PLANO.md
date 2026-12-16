# Plano — Fazenda Vista da Serra

## Objetivo
Landing page profissional para a Fazenda Vista da Serra (eventos e hospedagem em Igarapé – MG).
A conversão principal é o cliente iniciar uma conversa no WhatsApp para pedir orçamento.

## Telas
| Rota | Conteúdo |
|---|---|
| `/` | Página única com as seções: Início (apresentação), O espaço (eventos e hospedagem), Fotos (galeria com "mostrar mais" sob demanda e ampliação), Sobre nós, Contato (WhatsApp com mensagem montada, Instagram, Airbnb, mapa sob demanda) |
| `/privacidade/` | Política de Privacidade (modelo, requer revisão jurídica) |
| `/termos/` | Termos de Uso (modelo, requer revisão jurídica) |
| `/404` | Página não encontrada útil, servida com status HTTP 404 |

## Stack
- **Astro (saída estática / SSG)**: HTML pronto no build, zero JavaScript por padrão, otimização de imagem (AVIF/WebP + srcset) no build.
- JavaScript mínimo, em TypeScript, sem framework: menu móvel, galeria, ampliação de fotos, montador de mensagem do WhatsApp e mapa com consentimento.
- Fontes auto-hospedadas (@fontsource, licença OFL).
- Hospedagem: **Cloudflare Pages** (grátis, uso comercial permitido, sem marca d'água, CDN, HTTPS, Brotli). Netlify funciona com os mesmos arquivos.
- **Sem banco, sem servidor, sem login.** Decisão consciente: o site não precisa guardar nada, e o que não existe não pode vazar.

## Modelo de dados
Não há banco. O conteúdo fica em arquivos versionados (`src/content/site.ts` e `src/content/galeria.ts`).

## Dados pessoais
| Dado | Onde | Finalidade | Observação |
|---|---|---|---|
| Tipo de evento, data, nº de convidados (opcionais) | Só no navegador do visitante | Montar o texto da mensagem do WhatsApp | Nunca chega ao nosso servidor. Só sai do navegador quando o visitante toca em "Enviar pelo WhatsApp" (vai para o WhatsApp/Meta). |
| Escolha sobre o mapa (aceitou/recusou) | `localStorage` do visitante | Lembrar a escolha de consentimento | Estritamente necessário. Não identifica a pessoa. |
| Cookies do Google Maps | Navegador, definidos pelo Google | Exibir o mapa | Só carregam após o aceite explícito. |

O site não coleta nome, e-mail, telefone ou CPF.

## Design tokens (resumo, detalhes em `src/styles/tokens.css`)
- Marca: verde-mata `#23362B`. Ação principal: ouro velho `#825E27` (já é a cor de tema do Linktree oficial da fazenda).
- Neutros: escala de 9 tons de cinza-sálvia frio.
- Semânticas: erro `#B42318`, aviso `#8A5A00`, sucesso `#2F6B3A`. Usadas só com esse significado.
- Tipos: Alegreya (títulos, 500) e Alegreya Sans (texto, 400/700). Cinco tamanhos.
- Espaçamento em base 4/8px, raio único de 6px, ícones lineares com traço de 1,75px.
