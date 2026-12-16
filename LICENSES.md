# Licenças e origem dos ativos (IP-01, IP-03)

## Fontes
| Ativo | Origem | Licença | Uso comercial | Atribuição |
|---|---|---|---|---|
| Alegreya (peso 500) | Huerta Tipográfica, via pacote npm `@fontsource/alegreya` | SIL Open Font License 1.1 | Sim | Não exigida no site; licença acompanha o pacote |
| Alegreya Sans (pesos 400 e 700) | Huerta Tipográfica, via `@fontsource/alegreya-sans` | SIL Open Font License 1.1 | Sim | Não exigida no site; licença acompanha o pacote |

## Imagens
| Ativo | Origem | Licença |
|---|---|---|
| `src/assets/hero-exemplo.jpg`, `src/assets/sobre-exemplo.jpg`, `src/assets/galeria/exemplo-*.jpg`, `public/og-image.jpg` | Geradas por código neste projeto (`scripts/gerar-fotos-exemplo.mjs`) | Obra própria do projeto, sem restrição |
| `public/favicon.svg` | Desenhado neste projeto | Obra própria do projeto |

**Nenhuma foto do Instagram, do Airbnb ou de bancos de imagem foi usada.** As fotos reais da fazenda devem ser fornecidas pelo proprietário, que precisa ter o direito de uso delas. Se alguma foto for de fotógrafo contratado, confirme no contrato a cessão de direitos para uso no site e, se exigido, adicione o crédito na legenda.

Logo: a fazenda não forneceu arquivo de logo. O site usa o nome escrito na fonte Alegreya. O avatar do Linktree não foi copiado (IP-02).

## Dependências de código
Verificado com `npx license-checker-rseidelsohn --production --summary` em 15/12/2026:

| Licença | Pacotes | Observação |
|---|---|---|
| MIT, ISC, BSD-2/3-Clause, Apache-2.0, BlueOak-1.0.0, CC0-1.0, 0BSD | maioria | Permissivas |
| OFL-1.1 | 2 (fontes) | Permissiva para fontes |
| MPL-2.0 | `lightningcss` | Copyleft por arquivo; usado só no build, não é distribuído no site |
| Apache-2.0 AND LGPL-3.0-or-later | `@img/sharp-win32-x64` (libvips) | Usado só no build para otimizar imagens; não é distribuído no site e não obriga a abrir o código do site |

Nenhuma dependência GPL ou AGPL. O JavaScript entregue ao visitante é só código próprio deste projeto, sem bibliotecas de terceiros.
