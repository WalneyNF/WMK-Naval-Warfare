# WMK Naval Academy — arquitetura 0.5.0

Autor: Walney Moreira Klein — walneyk@hotmail.com. Licença MIT.

## Decisão de integração
Uma aplicação WebGL existente (`index.html`) é o ambiente de simulação compartilhado. `academy.html` configura uma sessão via parâmetros URL validados por `academy-core.js`. O modo normal permanece disponível sem parâmetros. `createSession` e `observe` registram máximos e eventos de navegação a cada passo fixo de 1/60 s; o HUD e o armazenamento são atualizados quatro vezes por segundo. `parseProgress` aceita apenas IDs conhecidos, e `mergeProgress` elimina duplicidades. Certificação exclusivamente interna ao jogo.

`src/ship-render.js` centraliza a renderização naval, evitando código duplicado entre o jogo e o Model Inspector. `src/gl.js` aplica presets de luz, ondulação e neblina. `src/studio.js` importa `stepShip`, `VisualFX`, `drawHelicopter`, `renderShip` e `instrumentsHTML`. `src/deck-logistics.js` implementa uma máquina de estados fictícia isolada de logística 2D, sem procedimentos militares reais. `data/exercises/` oferece presets importáveis; `catalog.json` é um espelho de referência dos objetivos definidos no código, não um catálogo de regras executado automaticamente.

## Contrato dos presets
`classId` deve ser uma das nove classes cadastradas; `exercise` é `all` ou um objetivo cadastrado. `hour`: 0–23; `waves`: 0–100; `bots`: 0–10 (limite efetivo do mapa), `moving`, `metrics`: booleanos; `quality`: .55/.85/1. Weather: clear, cloud, rain, fog, storm. Valores importados são normalizados; não executamos código fornecido pelo JSON. A extensão atual permite configurar cenários existentes, não criar regras arbitrárias. Os presets dos estúdios contêm `lab` e `settings` e são importados apenas pelo mesmo laboratório.

## Escopo e originalidade
- Treinamento medido e separado da batalha, por classe, com progressão local.
- Studio utiliza o mesmo renderizador/telemetria do jogo, não imagens de terceiros.
- Gestão do porta-aviões e apoio não se limitam a combate. Elevador e oficina são abstrações de jogo; sem integração física entre conveses.
- Preserve referências e documentação das versões 0.3.x. Não alegamos prova jurídica absoluta de originalidade.

## Pendências
Validação visual e performance no Windows; interiores e elevadores 3D, resgate jogável, tripulação, veículos, controle individual, câmera livre no jogo, recursos ilimitados, editor de regras/cenários avançado, todos os 108+ exercícios originalmente sugeridos, editor de modelos e progressão em campanhas. Não foi criada uma release remota nesta entrega.
