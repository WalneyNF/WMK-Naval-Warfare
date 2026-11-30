# Arquitetura técnica
Proposta inicial: HTML/CSS/JavaScript ES modules, Three.js, WebGL, JSON. Fixar versão da biblioteca após teste de compatibilidade; não presumir suporte da GT 710 a qualquer versão. Servir por HTTP; evitar CDN em distribuição final.

## Estrutura
```text
src/core/       loop, eventos, estado, relógio
src/ocean/      ondas, materiais, espuma
src/physics/    integração, flutuação visual, colisões
src/ships/      modelos, módulos, montagem
src/combat/     estados e efeitos virtuais
src/sensors/    detecção e minimapa
src/cameras/    controle e zoom
src/ai/         bots e navegação
src/missions/   objetivos e resultados
src/economy/    pesquisa, inventário
src/ui/         porto, HUD, menus
data/          catálogos e configurações
labs/          experimentos isolados
editors/       ferramentas de autoria
tests/         testes de unidade e integração
assets/        recursos originais/licenciados
```

## Fluxo de execução
Input → comando → simulação em passo fixo → eventos → atualização de estado → interpolação visual → renderização/HUD. Usar requestAnimationFrame para renderização; limitar acumulador após pausa ou perda de foco. Sem lógica de jogo baseada em FPS.

## Dados
Unidades internas: metros, segundos e radianos; exibir nós na interface. Identificadores estáveis, schemaVersion e validação de JSON. Exemplo fictício:
```json
{"schemaVersion":1,"id":"atlantis","class":"cruiser","maxSpeedKnots":32,"hp":30000,"model":"atlantis.glb"}
```
Salvamento local com versão e migração; IndexedDB se crescer. Nunca executar conteúdo importado como código. Limitar tamanho e validar campos.

## Oceano
Ondas de Gerstner sobre malha com LOD, normal e iluminação especular, neblina no horizonte. Amostrar altura e inclinação para balanço visual; espuma e esteira por partículas reutilizadas. Separar simulação visual de deslocamento. Reflexos simplificados no preset baixo.

## Desempenho
Começar em 1280×720, meta indicativa de 30 FPS no equipamento alvo (não medida). Presets baixo/médio/alto; limitar pixel ratio, sombras, partículas e geometria; instancing e pooling; reduzir atualizações do HUD; descarregar recursos ao trocar cena. Medir FPS, frame time e draw calls. Se WebGL incompatível, exibir diagnóstico.

## Laboratórios
Ocean, Ship, Physics, Turret, Combat, Camera, Radar, AI, Map, Mission, HUD e Weather Labs. Cada um compartilha módulos do núcleo, possui controles, presets JSON e testes documentados. Editores futuros com Monaco local e importação/exportação glTF.

## Testes
Unidade: conversões, integração independente de FPS, limites de estado, validação JSON, pontuação. Integração: porto→treino→porto, pausa, troca de câmera e recarga fictícia. Manual: zoom, redimensionamento, teclado, GPU e perda de foco. Testar sem erros no console e registrar hardware/navegador.

## Segurança e manutenção
Sem chaves API no frontend; sanitizar textos importados, evitar eval, fixar dependências e registrar licenças. Multiplayer futuro exige servidor autoritativo, validação de comandos e proteção contra abuso. Não faz parte do MVP.