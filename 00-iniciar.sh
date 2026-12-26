#!/usr/bin/env bash
# =======================================================================
#            BLOG DA MICHA — CLI & AMBIENTE DOCKER (MONOREPO)
# =======================================================================

cd "$(dirname "$0")" || exit 1

# Paleta de Cores ANSI
C_RESET="\033[0m"
C_BOLD="\033[1m"
C_CYAN="\033[36m"
C_GREEN="\033[32m"
C_YELLOW="\033[33m"
C_RED="\033[31m"
C_MAGENTA="\033[35m"
C_GRAY="\033[90m"

check_docker() {
    if ! docker info >/dev/null 2>&1; then
        echo -e "${C_RED}[ERRO] O Docker daemon não está rodando.${C_RESET}"
        echo -e "${C_YELLOW}Inicie o Docker Desktop ou o serviço Docker e tente novamente.${C_RESET}"
        exit 1
    fi
}

detect_ip() {
    LOCAL_IP=""
    if [ -f /proc/sys/fs/binfmt_misc/WSLInterop ] || [ -n "$WSL_DISTRO_NAME" ]; then
        if command -v powershell.exe >/dev/null 2>&1; then
            WIN_IP=$(powershell.exe -NoProfile -Command "(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { (\$_.IPAddress -like '192.168.*' -or \$_.IPAddress -like '10.*') -and \$_.IPAddress -notlike '192.168.56.*' -and \$_.InterfaceAlias -notlike '*Virtual*' -and \$_.InterfaceAlias -notlike '*vEthernet*' } | Select-Object -ExpandProperty IPAddress -First 1)" 2>/dev/null | tr -d '\r\n')
            if [ -n "$WIN_IP" ]; then
                LOCAL_IP="$WIN_IP"
            fi
        fi
    fi

    if [ -z "$LOCAL_IP" ]; then
        if command -v hostname >/dev/null 2>&1; then
            LOCAL_IP=$(hostname -I 2>/dev/null | awk '{print $1}')
        fi

        if [ -z "$LOCAL_IP" ] || [ "$LOCAL_IP" = "127.0.0.1" ]; then
            if command -v ip >/dev/null 2>&1; then
                LOCAL_IP=$(ip route get 1.1.1.1 2>/dev/null | grep -oP 'src \K\S+')
            fi
        fi
    fi

    if [ -z "$LOCAL_IP" ]; then
        LOCAL_IP="localhost"
    fi

    export HOST_IP="${LOCAL_IP}"
}

read_env_var() {
    local file="$1"
    local key="$2"
    local val=""
    if [ -f "$file" ]; then
        val=$(grep -E "^[[:space:]]*${key}[[:space:]]*=" "$file" | tail -n 1 | cut -d '=' -f 2- | tr -d ' "\r\n' | tr -d "'")
    fi
    printf '%s' "$val"
}

validate_port() {
    local p="$1"
    [[ "$p" =~ ^[0-9]{2,5}$ ]] && [ "$p" -ge 1 ] && [ "$p" -le 65535 ]
}

generate_secret() {
    if command -v openssl >/dev/null 2>&1; then
        openssl rand -base64 32 | tr -d '\r\n'
    else
        head -c 32 /dev/urandom | base64 | tr -d '\r\n'
    fi
}

ensure_backend_env() {
    if [ ! -f "backend/.env" ]; then
        echo -e "${C_YELLOW}[AVISO] backend/.env não encontrado.${C_RESET}"
        if [ -f "backend/.env.example" ]; then
            echo -e "${C_CYAN}Criando backend/.env a partir de backend/.env.example com segredos aleatórios...${C_RESET}"
            umask 077
            cp backend/.env.example backend/.env
            local k1 k2 k3 k4
            k1=$(generate_secret)
            k2=$(generate_secret)
            k3=$(generate_secret)
            k4=$(generate_secret)
            sed -i "s|^APP_KEYS=.*|APP_KEYS=${k1},${k2},${k3},${k4}|" backend/.env
            sed -i "s|^API_TOKEN_SALT=.*|API_TOKEN_SALT=$(generate_secret)|" backend/.env
            sed -i "s|^ADMIN_JWT_SECRET=.*|ADMIN_JWT_SECRET=$(generate_secret)|" backend/.env
            sed -i "s|^TRANSFER_TOKEN_SALT=.*|TRANSFER_TOKEN_SALT=$(generate_secret)|" backend/.env
            sed -i "s|^JWT_SECRET=.*|JWT_SECRET=$(generate_secret)|" backend/.env
            sed -i "s|^ENCRYPTION_KEY=.*|ENCRYPTION_KEY=$(generate_secret)|" backend/.env
            chmod 600 backend/.env
            echo -e "${C_GREEN}[OK] backend/.env criado com permissão 600.${C_RESET}"
        else
            echo -e "${C_RED}[ERRO] backend/.env.example não encontrado.${C_RESET}"
            exit 1
        fi
    fi
}

load_env_files() {
    if [ ! -f ".env" ] && [ -f ".env.example" ]; then
        echo -e "${C_CYAN}Criando .env na raiz a partir de .env.example...${C_RESET}"
        cp .env.example .env
        echo -e "${C_GREEN}[OK] .env criado com portas e URLs padrão.${C_RESET}"
    fi

    ensure_backend_env

    local fe_port be_port sb_port
    fe_port=$(read_env_var ".env" "FRONTEND_PORT")
    be_port=$(read_env_var ".env" "BACKEND_PORT")
    sb_port=$(read_env_var ".env" "STORYBOOK_PORT")

    FRONTEND_PORT="${FRONTEND_PORT:-${fe_port:-3000}}"
    BACKEND_PORT="${BACKEND_PORT:-${be_port:-1337}}"
    STORYBOOK_PORT="${STORYBOOK_PORT:-${sb_port:-6006}}"

    for p_name in FRONTEND_PORT BACKEND_PORT STORYBOOK_PORT; do
        local p_val="${!p_name}"
        if ! validate_port "$p_val"; then
            echo -e "${C_RED}[ERRO] ${p_name} inválida: '${p_val}'. Abortando.${C_RESET}"
            exit 1
        fi
    done

    export FRONTEND_PORT BACKEND_PORT STORYBOOK_PORT
}

open_browser() {
    local url="$1"
    [ -z "$url" ] && return

    if [ -f /proc/sys/fs/binfmt_misc/WSLInterop ] || [ -n "$WSL_DISTRO_NAME" ]; then
        if command -v cmd.exe >/dev/null 2>&1; then
            cmd.exe /c start "$url" >/dev/null 2>&1 &
            return
        elif command -v powershell.exe >/dev/null 2>&1; then
            powershell.exe -NoProfile -Command "Start-Process '$url'" >/dev/null 2>&1 &
            return
        fi
    fi

    if command -v xdg-open >/dev/null 2>&1; then
        xdg-open "$url" >/dev/null 2>&1 &
    elif command -v gnome-open >/dev/null 2>&1; then
        gnome-open "$url" >/dev/null 2>&1 &
    fi
}

print_banner() {
    detect_ip
    load_env_files
    echo -e "${C_CYAN}${C_BOLD}"
    echo "======================================================================="
    echo "          BLOG DA MICHA — MONOREPO DOCKER & CLI LAUNCHER"
    echo "======================================================================="
    echo -e "${C_RESET}${C_GRAY}  IP local: ${HOST_IP} | Frontend: :${FRONTEND_PORT} | Strapi: :${BACKEND_PORT} | Storybook: :${STORYBOOK_PORT}${C_RESET}"
    echo ""
}

show_urls() {
    echo ""
    echo -e "${C_GREEN}${C_BOLD}Serviços disponíveis:${C_RESET}"
    echo -e "  • Frontend (Next.js):  ${C_CYAN}http://localhost:${FRONTEND_PORT}${C_RESET}"
    echo -e "  • Strapi Admin:        ${C_CYAN}http://localhost:${BACKEND_PORT}/admin${C_RESET}"
    echo -e "  • GraphQL Endpoint:    ${C_CYAN}http://localhost:${BACKEND_PORT}/graphql${C_RESET}"
    echo -e "  • Storybook:           ${C_CYAN}http://localhost:${STORYBOOK_PORT}${C_RESET}"
    echo ""
}

cmd_dev() {
    check_docker
    load_env_files
    echo -e "${C_CYAN}Subindo ambiente de desenvolvimento (backend + frontend)...${C_RESET}"
    docker compose --profile dev up -d --build backend frontend
    show_urls
}

cmd_backend() {
    check_docker
    load_env_files
    echo -e "${C_CYAN}Subindo apenas o backend Strapi 5 (SQLite)...${C_RESET}"
    docker compose --profile backend up -d --build backend
    echo -e "${C_GREEN}Strapi Admin: http://localhost:${BACKEND_PORT}/admin${C_RESET}"
    echo -e "${C_GREEN}GraphQL:      http://localhost:${BACKEND_PORT}/graphql${C_RESET}"
}

cmd_frontend() {
    check_docker
    load_env_files
    echo -e "${C_CYAN}Subindo apenas o frontend Next.js 16...${C_RESET}"
    docker compose --profile frontend up -d --build frontend
    echo -e "${C_GREEN}Frontend: http://localhost:${FRONTEND_PORT}${C_RESET}"
}

cmd_storybook() {
    check_docker
    load_env_files
    echo -e "${C_CYAN}Subindo Storybook 11...${C_RESET}"
    docker compose --profile storybook up -d --build storybook
    echo -e "${C_GREEN}Storybook: http://localhost:${STORYBOOK_PORT}${C_RESET}"
}

cmd_prod() {
    check_docker
    load_env_files
    echo -e "${C_MAGENTA}Fazendo build e subindo ambiente de produção...${C_RESET}"
    docker compose --profile prod up -d --build backend-prod frontend-prod
    show_urls
}

cmd_stop() {
    check_docker
    echo -e "${C_YELLOW}Parando containers...${C_RESET}"
    docker compose --profile dev --profile storybook --profile prod stop
    echo -e "${C_GREEN}[OK] Containers parados.${C_RESET}"
}

cmd_down() {
    check_docker
    echo -e "${C_YELLOW}Removendo containers e rede (volumes preservados)...${C_RESET}"
    docker compose --profile dev --profile storybook --profile prod down
    echo -e "${C_GREEN}[OK] Ambiente encerrado.${C_RESET}"
}

cmd_clean() {
    check_docker
    echo -e "${C_RED}[ATENÇÃO] Isso removerá os containers, rede e VOLUMES (incluindo banco SQLite no Docker).${C_RESET}"
    read -r -p "Tem certeza? [s/N]: " confirm
    if [[ "$confirm" =~ ^[SsYy]$ ]]; then
        docker compose --profile dev --profile storybook --profile prod down -v
        echo -e "${C_GREEN}[OK] Limpeza completa concluída.${C_RESET}"
    else
        echo "Operação cancelada."
    fi
}

cmd_status() {
    check_docker
    docker compose --profile dev --profile storybook --profile prod ps
}

cmd_logs() {
    check_docker
    local service="${1:-}"
    if [ -n "$service" ]; then
        docker compose --profile dev --profile storybook --profile prod logs -f "$service"
    else
        docker compose --profile dev --profile storybook --profile prod logs -f --tail=100
    fi
}

cmd_build_local() {
    npm run build
}

cmd_lint() {
    npm run lint
}

cmd_typecheck() {
    npm run typecheck
}

cmd_test() {
    npm test
}

show_help() {
    echo "Uso: ./00-iniciar.sh [comando]"
    echo ""
    echo "Comandos:"
    echo "  dev         Sobe backend + frontend em modo desenvolvimento (Docker)"
    echo "  backend     Sobe apenas o Strapi 5 + SQLite (Docker)"
    echo "  frontend    Sobe apenas o Next.js 16 (Docker)"
    echo "  storybook   Sobe o Storybook 11 (Docker)"
    echo "  prod        Faz build e sobe backend-prod + frontend-prod (Docker)"
    echo "  status      Exibe o status dos containers"
    echo "  logs [svc]  Acompanha logs dos containers (opcional: serviço)"
    echo "  stop        Para os containers em execução"
    echo "  down        Remove containers e rede (mantém volumes)"
    echo "  clean       Remove containers, rede e volumes (incluindo SQLite)"
    echo "  build       Roda build local (frontend + backend)"
    echo "  lint        Roda ESLint local (frontend + backend)"
    echo "  typecheck   Roda verificação TypeScript local (frontend)"
    echo "  test        Roda testes locais (frontend + backend)"
    echo "  help        Exibe esta ajuda"
}

interactive_menu() {
    while true; do
        print_banner
        echo -e "${C_BOLD}Escolha uma opção:${C_RESET}"
        echo -e "  ${C_GREEN}1)${C_RESET} Subir Dev completo (Backend Strapi 5 + Frontend Next.js 16)"
        echo -e "  ${C_GREEN}2)${C_RESET} Subir apenas Backend (Strapi 5 + SQLite)"
        echo -e "  ${C_GREEN}3)${C_RESET} Subir apenas Frontend (Next.js 16)"
        echo -e "  ${C_GREEN}4)${C_RESET} Subir Storybook 11"
        echo -e "  ${C_MAGENTA}5)${C_RESET} Subir Produção (build + start)"
        echo -e "  ${C_CYAN}6)${C_RESET} Ver status dos containers"
        echo -e "  ${C_CYAN}7)${C_RESET} Ver logs (tempo real)"
        echo -e "  ${C_YELLOW}8)${C_RESET} Parar containers (stop)"
        echo -e "  ${C_YELLOW}9)${C_RESET} Derrubar containers (down, mantém volumes)"
        echo -e "  ${C_RED}10)${C_RESET} Limpeza total (down -v, apaga volumes)"
        echo -e "  ${C_GRAY}11)${C_RESET} Rodar lint + typecheck + testes (local)"
        echo -e "  ${C_GRAY}0)${C_RESET} Sair"
        echo ""
        read -r -p "Opção: " opt
        echo ""
        case "$opt" in
            1) cmd_dev; open_browser "http://localhost:${FRONTEND_PORT}" ;;
            2) cmd_backend; open_browser "http://localhost:${BACKEND_PORT}/admin" ;;
            3) cmd_frontend; open_browser "http://localhost:${FRONTEND_PORT}" ;;
            4) cmd_storybook; open_browser "http://localhost:${STORYBOOK_PORT}" ;;
            5) cmd_prod; open_browser "http://localhost:${FRONTEND_PORT}" ;;
            6) cmd_status ;;
            7) cmd_logs ;;
            8) cmd_stop ;;
            9) cmd_down ;;
            10) cmd_clean ;;
            11) cmd_lint && cmd_typecheck && cmd_test ;;
            0) echo "Até mais!"; exit 0 ;;
            *) echo -e "${C_RED}Opção inválida.${C_RESET}" ;;
        esac
        echo ""
        read -r -p "Pressione Enter para voltar ao menu..." _
    done
}

# Execução via argumento CLI ou menu interativo
case "${1:-}" in
    "") interactive_menu ;;
    dev) cmd_dev ;;
    backend) cmd_backend ;;
    frontend) cmd_frontend ;;
    storybook) cmd_storybook ;;
    prod) cmd_prod ;;
    status) cmd_status ;;
    logs) shift; cmd_logs "$@" ;;
    stop) cmd_stop ;;
    down) cmd_down ;;
    clean) cmd_clean ;;
    build) cmd_build_local ;;
    lint) cmd_lint ;;
    typecheck) cmd_typecheck ;;
    test) cmd_test ;;
    help|-h|--help) show_help ;;
    *)
        echo -e "${C_RED}Comando desconhecido: $1${C_RESET}"
        show_help
        exit 1
        ;;
esac
