# Licenças e origem dos ativos (IP-01, IP-03)

## Fontes
| Ativo | Origem | Licença | Uso comercial | Atribuição |
|---|---|---|---|---|
| Newsreader (peso 400) | Production Type, via pacote npm `@fontsource/newsreader` | SIL Open Font License 1.1 | Sim | Não exigida no site; licença acompanha o pacote |
| Instrument Sans (variável, pesos 400 a 700) | Instrument, via `@fontsource-variable/instrument-sans` | SIL Open Font License 1.1 | Sim | Não exigida no site; licença acompanha o pacote |

Referência visual da versão editorial: estilo "Steep" publicado no Refero Styles. Foram usadas só ideias de paleta, tipografia e composição; nenhum código, imagem, fonte ou marca do Steep foi copiado. As fontes originais (Signifier e Söhne) são comerciais e foram substituídas pelas acima.

## Imagens
| Ativo | Origem | Licença / autorização |
|---|---|---|
| `src/assets/galeria/*.jpg`, `src/assets/abertura.jpg`, `src/assets/sobre.jpg`, `public/og-image.jpg` | Fotos publicadas no Instagram oficial @vistadaserraigarape (carrosséis de 02/12/2026 e 09/12/2026) | De propriedade da Fazenda Vista da Serra. Uso no site autorizado pelo proprietário em 15/12/2026. |
| `public/favicon.svg` | Desenhado neste projeto | Obra própria do projeto |

Critérios aplicados na seleção:
- Só publicações da própria conta da fazenda. Publicações em colaboração com outras contas (DJs e convidados) ficaram de fora, porque o direito sobre elas é de terceiros.
- Nenhuma foto com convidados identificáveis, em especial a debutante de uma festa de 15 anos (direito de imagem e LGPD-12). "salao-decorado" e "mesa-posta" foram recortadas para retirar pessoas e o monograma com as iniciais de uma cliente.
- Metadados EXIF/GPS removidos no processamento.
- Se alguma foto for de fotógrafo contratado, confirme no contrato a cessão de direitos para uso no site e, se exigido, adicione o crédito.

Logo: a fazenda não forneceu arquivo de logo. O site usa o nome escrito na fonte Alegreya.

## Dependências de código
Verificado com `npx license-checker-rseidelsohn --production --summary` em 15/12/2026:

| Licença | Pacotes | Observação |
|---|---|---|
| MIT, ISC, BSD-2/3-Clause, Apache-2.0, BlueOak-1.0.0, CC0-1.0, 0BSD | maioria | Permissivas |
| OFL-1.1 | 2 (fontes) | Permissiva para fontes |
| MPL-2.0 | `lightningcss` | Copyleft por arquivo; usado só no build, não é distribuído no site |
| Apache-2.0 AND LGPL-3.0-or-later | `@img/sharp-win32-x64` (libvips) | Usado só no build para otimizar imagens; não é distribuído no site e não obriga a abrir o código do site |

Nenhuma dependência GPL ou AGPL. O JavaScript entregue ao visitante é só código próprio deste projeto, sem bibliotecas de terceiros.
