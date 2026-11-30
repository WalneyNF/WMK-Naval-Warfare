# Documento de Game Design (GDD)
Estado: proposta, não implementação. Revisão 0.1 — 30/11/2026.

## Identidade
Simulador naval arcade-tático com física visual convincente e progressão persistente. O jogador começa na academia naval, seleciona uma embarcação, prepara módulos e tripulação, participa de operações e retorna ao porto para investir recursos. Nenhuma dependência de servidores externos para o modo solo.

## Loop
Porto → seleção → preparação → missão → debriefing → recompensas → pesquisa/estaleiro → porto.

## Porto e estaleiro
Câmera orbital, zoom, iluminação, clima e catálogo filtrável. Ficha de deslocamento, velocidade, integridade, sensores e equipamentos. Estaleiro com casco, superestrutura, propulsão e pontos de montagem; orçamento de massa e energia em unidades de jogo; validação de colisões e compatibilidade de peças. Exportação/importação JSON. Modelos originais ou licenciados, nunca extraídos do WOWS.

## Classes
| Classe | Papel | Mecânica distintiva |
|---|---|---|
| Cruzador | Suporte flexível | Torres independentes e sensores |
| Encouraçado | Linha pesada | Inércia e resistência |
| Contratorpedeiro | Reconhecimento | Agilidade e ocultamento |
| Porta-aviões | Comando aéreo | Três grupos de aeronaves, helicópteros em fase posterior |
| Submarino | Exploração submersa | Profundidade, autonomia e sonar |
| Experimental | Tecnologia fictícia | Energia e drones |

Frota inicial fictícia: Atlantis (cruzador), Atlas (encouraçado), Orion (contratorpedeiro). Valores serão balanceados em testes, não apresentados como dados reais.

## Navegação
W/S alteram ordem de potência (ré, parado, 1/4, 1/2, 3/4, total); A/D controlam leme. Inércia, desaceleração, curva de giro e limites dependem da classe. Mouse orbita/mira; roda controla zoom; M abre mapa; P pausa; F1 ajuda. Teclas remapeáveis. Câmeras terceira pessoa, binóculo, livre e ponte.

## Combate fictício
Torres animadas com estados de recarga, mira e limites do modelo. Projéteis virtuais, colisões, efeitos, HP, módulos e consumíveis. Parâmetros de balanceamento próprios, definidos em JSON. Modo treino sem adversários móveis primeiro; bots depois. Feedback visual e sonoro, sem informações reais de armamentos.

## HUD
Placar e objetivos no topo, HP e telégrafo à esquerda, inventário e recarga ao centro inferior, minimapa à direita. Identificadores de aliados e inimigos detectados, distância virtual, estado de módulos. Minimap com camadas, zoom, opacidade e navegação por waypoints. Presets de mira clássica, digital e futurista. Layout redimensionável e persistente.

## Progressão
XP por objetivos, suporte e conclusão; créditos para aquisição/manutenção; árvore por classe e eras históricas, modernas e fictícias. Tripulação com capitão, navegador, engenheiro, operador de sensores e equipe de reparos. Sem monetização obrigatória prevista.

## Operações
Treinamento, cooperativo offline, dominação, escolta, sobrevivência, campanha e sandbox. Dominação: pontos por ocupação de setores e vitória por limite de pontos ou objetivos. Multiplayer somente após validação do solo.

## Acessibilidade
Português brasileiro, escalonamento HUD, contraste, símbolos além de cores, remapeamento, pausa e configurações de áudio independentes.

## Critério do MVP
Abrir porto, escolher um entre três navios, iniciar treino, navegar com inércia, trocar câmera, visualizar minimapa e retornar ao porto sem erros de console. Persistência local e teste de desempenho registrados.