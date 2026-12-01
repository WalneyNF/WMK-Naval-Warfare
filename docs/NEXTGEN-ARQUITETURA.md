# WMK Naval Warfare 0.6.0 — Arquitetura e originalidade

Autor: **Walney Moreira Klein — walneyk@hotmail.com** · MIT

## Material de referência reaberto

Os quatro ZIPs foram inventariados novamente nesta revisão: `navios.zip` (40), `porta avioes.zip` (72), `submarinos(1).zip` (44), `Nam Atlantico.zip` (39), total de 195 imagens nos arquivos compactados. Há também capturas avulsas na conversa. Foi inspecionada uma amostra visual de cinco posições espaçadas de cada ZIP (20 imagens), complementando as análises anteriores registradas nos documentos 0.3.7 e 0.3.9. Não se trata de uma análise quadro a quadro de vídeo nem de uma comparação exaustiva de todos os produtos comerciais.

| Evidência na amostra (índice no ZIP) | Decisão de projeto original | Implementação |
|---|---|---|
| Navios 1, 11, 21, 30, 40: cascos, superestruturas e ângulos variados | Perfil de casco por classe, convés com aresta própria, iluminação corrigida | `model-engine.js`, `ship-render.js`, `gl.js` |
| Porta-aviões 19: vista de convés; 37: enquadramento aéreo; 1/54/72: interface e resultados | Câmeras separadas do controle; academia e estaleiro independentes | `view-settings.js`, `main.js`, `academy.html` |
| Submarinos 12, 23, 33: vistas de superfície e periscópio | Laboratório independente de exploração, telemetria de profundidade e autonomia fictícia | `nextgen.js`, `submarine.js`, `subsystems.js` |
| NAM Atlântico 1/11: convés e pessoas; 20/39: helicópteros; 29: área de elevador | Helicópteros com controle individual e missão fictícia de apoio; corte 3D artístico do elevador | `simulation-labs.js`, `nextgen.js` |

Nenhum arquivo visual dos ZIPs é incluído no projeto. As malhas são procedurais; não foram copiadas texturas, logos, dados de veículos reais ou interfaces dos jogos. O registro é rastreabilidade de autoria e não uma garantia jurídica de não infração.

## Separação de responsabilidades

- `model-engine.js`: loft com perfis normalizados, normais suavizadas, malhas de asas volumétricas e níveis de detalhe dos cascos.
- `gl.js`: renderização WebGL 1, inversa da escala na normal, correção do caso de câmera vertical, substituição de buffer no estaleiro.
- `view-settings.js`: presets validados, ângulos e suavização das câmeras. Alterações de escala são apenas de apresentação; navios ampliados no porto e aeronaves ampliadas em voo. O modelo de colisão não muda.
- `aircraft-render.js`: materiais visuais separados para cabine, motores e luzes. Mesma função no jogo e no inspector.
- `simulation-labs.js`: estados de voo individual, resgate fictício, validação de mapa, geometria de elevador e design de casco. Sem conexão com armamentos.
- `nextgen.js`: UI dos cinco laboratórios WebGL; reusa `GL`, `renderShip`, `drawHelicopter`, `stepShip`, `createDeck`.

## Roadmap de marcos

| Marco | Entrega 0.6.0 | Pendências |
|---|---|---|
| 0.5.1 | Escala, zoom, FOV, 8 vistas navais e novas malhas | Câmera livre real, cockpit completo, inspeção com clipping refinado |
| 0.5.2 | Loft e suavização, LOD de casco, buffers reusáveis | Sweep/Extrude/Revolve genéricos, UV, materiais PBR, instancing |
| 0.5.3 | Espuma procedural, reflexo especular ajustado e esteiras leves por classe | Ondas geométricas detalhadas, esteiras históricas, nuvens, chuva e iluminação noturna física |
| 0.5.4 | Elevador 3D em corte e oficina isolada | Hangar completo, veículos, tripulação, integração física ao convés |
| 0.5.5 | Laboratório de exploração e telemetria reutilizada | Compartimentos, novos modelos de submarino, cenários de exploração |
| 0.5.6 | Helicóptero individual, controle arcade e resgate fictício | Cockpit, física aeronáutica mais completa, integração ao esquadrão |
| 0.5.7 | Editor de ilhas, prévia 3D, JSON | Portos, importação de mapas na batalha e editor de terreno livre |
| 0.5.8 | Estaleiro de perfis, dimensões e cor, JSON | Editor completo de componentes e exportação de novos veículos para o jogo |
| 0.5.9 | Testes de lógica, LOD por qualidade, memória de buffers | Perfil real de GPU, otimização por distância e testes gráficos Windows |
| 0.6.0 | Menu unificado e links dos novos laboratórios | Integração de estado entre laboratórios, campanhas e jogo principal |

A versão representa protótipos dos marcos; não uma conclusão comercial. Todas as mecânicas de combate existentes continuam com regras arcade; não são modeladas nesta revisão.
