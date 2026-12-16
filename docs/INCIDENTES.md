# Plano de resposta a incidentes (LGPD-11)

> Modelo. Revisar com advogado. Preencha os nomes antes de publicar.

## Contexto
O site é estático: não tem banco de dados, login nem formulário que envie dados a um servidor nosso. Os riscos realistas são:
1. alteração indevida do site (conta da hospedagem ou do GitHub invadida);
2. vazamento de conversas do WhatsApp/Instagram da fazenda (fora do site, mas são dados pessoais de clientes);
3. domínio sequestrado ou DNS alterado.

## Responsáveis
| Papel | Nome | Contato |
|---|---|---|
| Responsável pelo incidente (controlador) | _preencher_ | _preencher_ |
| Encarregado (DPO) ou canal de privacidade | _preencher_ | _preencher_ |
| Suporte técnico | _preencher_ | _preencher_ |

## Passo a passo
1. **Conter (primeiras horas):** trocar as senhas e ativar 2FA da hospedagem (Cloudflare), do GitHub, do registro do domínio, do WhatsApp Business e do Instagram. Revogar sessões abertas.
2. **Restaurar:** publicar de novo a última versão boa (no Cloudflare Pages: Deployments > versão anterior > "Rollback"). O código está versionado no git.
3. **Investigar:** registrar data e hora da descoberta. Guardar os logs de auditoria da Cloudflare (Manage Account > Audit Log), do GitHub (Settings > Security log) e prints do que foi visto.
4. **Avaliar o risco:** houve acesso a dados pessoais? De quantas pessoas? Que tipo de dado?
5. **Comunicar:** se o incidente puder trazer risco ou dano relevante, comunicar a ANPD (formulário no site gov.br/anpd) e as pessoas afetadas em até **3 dias úteis** a partir da ciência (Resolução CD/ANPD nº 15/2024).
6. **Registrar:** manter o registro do incidente por pelo menos 5 anos, mesmo que não tenha sido comunicado.

## Modelo de comunicado aos titulares
> Assunto: Aviso sobre incidente de segurança, Fazenda Vista da Serra
>
> Olá, [nome]. Em [data], identificamos [descrição curta do que aconteceu]. Os dados possivelmente afetados são: [lista]. Já tomamos estas medidas: [lista]. Recomendamos que você [ação, se houver]. Para dúvidas, fale com [canal de privacidade]. Também comunicamos o caso à Autoridade Nacional de Proteção de Dados.
