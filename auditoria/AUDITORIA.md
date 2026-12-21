# Auditoria do app Divisão da confra

Registro de todas as alterações do app. Cada alteração gera uma nova versão. Só as **5 últimas versões** ficam com cópia completa em `versoes/`, e só os 5 últimos backups ficam em `dados/`. As versões mais antigas continuam no histórico abaixo e podem ser recuperadas pelo link do commit no GitHub.

Horários no fuso de Salvador (UTC-3).

## Como restaurar uma versão

1. Abra a pasta da versão em `auditoria/versoes/` (por exemplo `v12_ec2ae99`).
2. Copie os arquivos dela para a raiz do repositório, substituindo os atuais, e faça o commit.
3. Para restaurar dados, use o arquivo JSON da pasta `dados/` (integrantes em `membros`, itens avulsos em `extras`).

## Versões no GitHub (FamiliaTripNF)

| Versão | Data | Commit | Alteração |
|---|---|---|---|
| v15 | 21/12/2026 14:05 | [fef537c](https://github.com/tiagosilva1702/FamiliaTripNF/commit/fef537c) | Permite editar itens avulsos |
| v14 | 21/12/2026 11:19 | [afd6bec](https://github.com/tiagosilva1702/FamiliaTripNF/commit/afd6bec) | Renomeia Ferry 1 e 2 para Ferry Ida e Ferry Volta |
| v13 | 21/12/2026 11:17 | [52dfb35](https://github.com/tiagosilva1702/FamiliaTripNF/commit/52dfb35) | Renomeia checks para NF1-NF3 e travessias para Ferry 1 e Ferry 2 |
| v12 | 21/12/2026 11:14 | [ec2ae99](https://github.com/tiagosilva1702/FamiliaTripNF/commit/ec2ae99) | Arredonda cada parte para cima no centavo, igual para todos |
| v11 | 21/12/2026 11:12 | [8314c97](https://github.com/tiagosilva1702/FamiliaTripNF/commit/8314c97) | Arredonda para cima o valor de cada integrante |
| v10 | 21/12/2026 11:09 | [58626a0](https://github.com/tiagosilva1702/FamiliaTripNF/commit/58626a0) | 51 Ice sai do total quando ninguém está marcado |
| v09 | 21/12/2026 11:05 | [2d82bf7](https://github.com/tiagosilva1702/FamiliaTripNF/commit/2d82bf7) | Adiciona Travessia 2 (ferry R$ 129,70) com check por integrante |
| v08 | 21/12/2026 11:04 | [390a361](https://github.com/tiagosilva1702/FamiliaTripNF/commit/390a361) | Adiciona Travessia 1 (ferry R$ 102,83) com check por integrante |
| v07 | 21/12/2026 10:59 | [2f7406e](https://github.com/tiagosilva1702/FamiliaTripNF/commit/2f7406e) | Mostra o valor de cada check marcado abaixo de cada integrante |
| v06 | 21/12/2026 10:55 | [5e16c16](https://github.com/tiagosilva1702/FamiliaTripNF/commit/5e16c16) | 51 Ice começa desmarcado para todos |
| v05 | 21/12/2026 10:53 | [59c69eb](https://github.com/tiagosilva1702/FamiliaTripNF/commit/59c69eb) | Adiciona check 51 Ice dividido só entre quem marcar |
| v04 | 21/12/2026 10:05 | [0b59704](https://github.com/tiagosilva1702/FamiliaTripNF/commit/0b59704) | Adiciona Pix de pagamento com botão de copiar chave |
| v03 | 21/12/2026 10:01 | [23321c3](https://github.com/tiagosilva1702/FamiliaTripNF/commit/23321c3) | Configura o projeto Firebase FamiliaTrip |
| v02 | 21/12/2026 09:42 | [ce18efb](https://github.com/tiagosilva1702/FamiliaTripNF/commit/ce18efb) | Valor do item avulso com vírgula automática |
| v01 | 21/12/2026 09:25 | [f302ee9](https://github.com/tiagosilva1702/FamiliaTripNF/commit/f302ee9) | App de divisão da confra com Firebase |

## Histórico anterior (app no Claude, antes do GitHub)

| Versão | Data | Alteração |
|---|---|---|
| v0.7 | 21/12/2026 09:06 | Nota 3 corrigida para Mercado Preço Único, Crédito |
| v0.6 | 21/12/2026 09:10 | Checks Nota 1, 2, 3 e Avulsos por integrante; cada nota dividida só entre os marcados |
| v0.5 | 21/12/2026 08:58 | Seção Todos os itens removida |
| v0.4 | 21/12/2026 08:57 | Check de pagamento passa a mostrar sempre o texto Pago |
| v0.3 | 21/12/2026 08:39 | Seção Todos os itens, com campo Qtd nos avulsos |
| v0.2 | 21/12/2026 08:36 | Itens avulsos somados ao total |
| v0.1 | 21/12/2026 08:32 | Primeira versão: integrantes, divisão igual e check de pago |

## Backups de dados

| Arquivo | Conteúdo |
|---|---|
| [2026-12-21_1405_dados.json](dados/2026-12-21_1405_dados.json) | 12 integrantes e 2 itens avulsos (v15) |
| [2026-12-21_1203_dados.json](dados/2026-12-21_1203_dados.json) | 12 integrantes e 2 itens avulsos (Firestore) |
