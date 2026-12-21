# Regulação em Saúde — Prefeitura Municipal de Iguaba Grande

Piloto front-end 100% estático (HTML/CSS/JS puro + `localStorage`) desenvolvido para demonstração do fluxo da **Central de Regulação da Secretaria Municipal de Saúde de Iguaba Grande**.

> **Aviso:** Este projeto não possui back-end real, Supabase, APIs externas ou envio de arquivos para servidor. Os dados e perfis de acesso são simulados localmente no navegador (chaves isoladas com prefixo `regulacao_igr_`).

## Estrutura do Projeto

- `index.html` — Tela de login simulada (RBAC) com acesso rápido em 1 clique e credenciais de teste.
- `dashboard.html` — Painel principal com indicadores dinâmicos (Total, Pendentes, Prioritários/Emergência e Concluídos) e atalhos rápidos.
- `novo-pedido.html` — Formulário de solicitação integrado ao shell lateral/superior, com máscaras de CPF, CNS e telefone, cálculo automático de idade (somente visualização), preenchimento automático do responsável e pré-visualização simulada de anexo.
- `fila.html` — Fila de regulação com busca (CPF, nome ou protocolo), filtros por prioridade/status e modal para visualização ou regulação (alteração de status, prioridade e parecer).
- `404.html` — Página de fallback autocontida para rotas inexistentes no GitHub Pages.
- `assets/css/theme.css` e `assets/css/layout.css` — Tema institucional adaptado da base visual Plataforma Kitsune, com suporte a modo claro/escuro e responsividade.
- `assets/js/masks.js`, `auth-sim.js`, `storage-sim.js`, `shell.js` — Scripts modulares em IIFE (sem `type="module"`), compatíveis com subcaminhos do GitHub Pages e abertura local.
- `assets/img/favicon.svg` — Ícone institucional SVG.
- `.nojekyll` — Desativa processamento Jekyll no GitHub Pages.

## Perfis de Teste (RBAC Simulado)

| Perfil | E-mail | Senha |
| :--- | :--- | :--- |
| **Admin / Coordenação** (`Carla Menezes`) | `coordenacao@saude.iguaba.rj.gov.br` | `admin123` |
| **Atendente / Recepção** (`Mariana Souza`) | `recepcao@saude.iguaba.rj.gov.br` | `recepcao123` |
| **Médico Regulador** (`Dr. Ricardo Alencar`) | `regulador@saude.iguaba.rj.gov.br` | `medico123` |

## Como Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie todos os arquivos desta pasta para a branch `main`.
2. No repositório, acesse **Settings → Pages**.
3. Em **Build and deployment**, selecione:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
4. Clique em **Save** e aguarde a publicação.
5. O piloto ficará disponível em `https://<seu-usuario>.github.io/<nome-do-repositorio>/`.
