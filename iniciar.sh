#!/usr/bin/env bash
# Instala as dependências (se precisar) e inicia o site da Fazenda Vista da Serra.
#
# Uso:
#   ./iniciar.sh              modo desenvolvimento, recarrega ao salvar   (http://localhost:4321)
#   ./iniciar.sh preview      gera o site final e serve como na hospedagem (http://localhost:4321)
#   ./iniciar.sh verificar    roda lint, tipos, testes e build (igual antes de publicar)
#   ./iniciar.sh instalar     só instala, sem iniciar
#   ./iniciar.sh ajuda        mostra esta ajuda
#
# Porta diferente: PORT=4400 ./iniciar.sh preview
# No Windows, rode pelo Git Bash: bash iniciar.sh

set -euo pipefail

NODE_MINIMO=22
MODO="${1:-dev}"
PORTA="${PORT:-4321}"

cd "$(dirname "$0")"

info() { printf '\n\033[1;32m==>\033[0m %s\n' "$*"; }
erro() { printf '\n\033[1;31mErro:\033[0m %s\n' "$*" >&2; exit 1; }

ajuda() {
  sed -n '2,13p' "$0" | sed 's/^# \{0,1\}//'
}

verificar_node() {
  command -v node >/dev/null 2>&1 || erro "Node.js não encontrado. Instale a versão ${NODE_MINIMO} ou mais nova em https://nodejs.org e rode de novo."
  command -v npm >/dev/null 2>&1 || erro "npm não encontrado. Ele vem junto com o Node.js: reinstale o Node.js."
  local versao
  versao="$(node -p 'process.versions.node.split(".")[0]')"
  if [ "$versao" -lt "$NODE_MINIMO" ]; then
    erro "Node.js $(node -v) é antigo. Este projeto precisa da versão ${NODE_MINIMO} ou mais nova (https://nodejs.org)."
  fi
  info "Node.js $(node -v) e npm $(npm -v) encontrados."
}

instalar_dependencias() {
  # Reinstala só quando falta node_modules ou o package-lock.json mudou desde a última instalação.
  if [ ! -d node_modules ] || [ ! -f node_modules/.package-lock.json ] || [ package-lock.json -nt node_modules/.package-lock.json ]; then
    info "Instalando dependências (npm ci). Na primeira vez leva 1 ou 2 minutos..."
    npm ci --no-fund --no-audit
  else
    info "Dependências já instaladas e atualizadas."
  fi
}

preparar_env() {
  if [ ! -f .env ]; then
    info "Criando .env para uso local (a partir de .env.example)."
    sed -e "s|^SITE_URL=.*|SITE_URL=http://localhost:${PORTA}|" \
        -e "s|^SITE_ENV=.*|SITE_ENV=development|" \
        .env.example > .env
  fi
}

porta_livre() {
  node -e '
    const s = require("node:net").createServer();
    s.once("error", () => process.exit(1));
    s.listen(Number(process.argv[1]), () => s.close(() => process.exit(0)));
  ' "$PORTA"
}

case "$MODO" in
  ajuda|-h|--help)
    ajuda
    ;;
  instalar)
    verificar_node
    instalar_dependencias
    preparar_env
    info "Pronto. Para iniciar: ./iniciar.sh"
    ;;
  dev)
    verificar_node
    instalar_dependencias
    preparar_env
    info "Iniciando em modo desenvolvimento. Abra o endereço que aparecer abaixo. Ctrl+C para parar."
    exec node --env-file=.env node_modules/astro/bin/astro.mjs dev --port "$PORTA"
    ;;
  preview)
    verificar_node
    instalar_dependencias
    porta_livre || erro "A porta ${PORTA} já está em uso. Feche o outro servidor ou use outra porta: PORT=4400 ./iniciar.sh preview"
    info "Gerando o site final..."
    SITE_URL="http://localhost:${PORTA}" SITE_ENV=development node node_modules/astro/bin/astro.mjs build
    info "Servindo em http://localhost:${PORTA} com os mesmos cabeçalhos da hospedagem. Ctrl+C para parar."
    PORT="$PORTA" exec node scripts/serve.mjs
    ;;
  verificar)
    verificar_node
    instalar_dependencias
    info "Rodando todas as verificações (leva cerca de 1 minuto)..."
    npm run verify
    info "Tudo certo."
    ;;
  *)
    printf 'Modo desconhecido: %s\n\n' "$MODO" >&2
    ajuda >&2
    exit 2
    ;;
esac
