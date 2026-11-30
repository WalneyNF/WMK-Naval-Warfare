<p align="center"><img src="assets/branding/logo.svg" alt="WMK Naval Warfare" width="900"></p>

# WMK Naval Warfare

> Domine os oceanos. Construa sua frota. Comande suas próprias batalhas.

[![Licença MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-green.svg)](LICENSE)

**Estado: planejamento inicial — ainda não há versão jogável.**

Simulador naval 3D para navegador, com identidade original, inspirado no gênero de combate naval de World of Warships, sem vínculo com seus desenvolvedores.

## Visão
- Porto 3D com câmera orbital e seleção de embarcações.
- Oceano procedural com ondas, espuma, esteiras e clima.
- Cruzadores, encouraçados, contratorpedeiros, porta-aviões e submarinos.
- Batalhas contra bots, campanhas e captura de setores.
- Estaleiro modular, pesquisa tecnológica, comandantes e tripulação.
- Laboratórios independentes para estudar programação de jogos.

## Documentação
- [Game Design](docs/GAME-DESIGN.md)
- [Arquitetura técnica](docs/ARQUITETURA.md)
- [Roadmap](docs/ROADMAP.md)
- [Análise das referências](docs/REFERENCIAS.md)
- [Portal de documentação HTML](docs/index.html)

## Tecnologia proposta
HTML5, CSS, JavaScript modular, Three.js/WebGL e JSON. Desenvolvimento local no VS Code, com servidor HTTP. A compatibilidade com GPUs antigas será validada durante os protótipos.

## Próxima implementação — versão 0.1.0
A partir das 16 capturas de referência, a prioridade é um fluxo funcional do porto ao treinamento:

| Referência observada | Implementação proposta | Etapa |
|---|---|---|
| Porto e seleção de navios | Câmera orbital, três navios originais, catálogo inferior e atributos | 0.1.0 |
| Oceano e ilhas | Ondas animadas, espuma, esteiras e cenário de treino | 0.1.0 |
| Telégrafo, leme e HP | Potência por etapas, inércia, nós, bússola e HUD | 0.1.0 |
| Minimap e piloto automático | Posições e orientação na primeira versão; camadas e rotas posteriormente | 0.1.0–0.3.0 |
| Binóculo e indicadores das torres | Câmeras e zoom primeiro; mira e recarga individual depois | 0.1.0–0.2.0 |
| Fila, composição das equipes e objetivos | Briefing local, bots e dominação | 0.3.0 |
| Equipamentos, árvore tecnológica e comandante | Inventário, pesquisa e tripulação | 0.4.0 |

Critério de aceite inicial: selecionar uma embarcação, iniciar treino, navegar, mudar de câmera, consultar o minimapa e retornar ao porto. Validar estabilidade e desempenho antes de expandir.

## Licença
Distribuído sob a [licença MIT](LICENSE). Recursos de terceiros, caso incorporados, mantêm suas respectivas licenças.

## Créditos
**Autor e idealizador: Walney Moreira Klein**  
**E-mail:** [walneyk@hotmail.com](mailto:walneyk@hotmail.com)  
**GitHub:** [WalneyNF](https://github.com/WalneyNF)  
Copyright © 2026 Walney Moreira Klein.

Projeto independente. Marcas de terceiros pertencem aos respectivos titulares. Nenhum recurso proprietário do jogo de referência deve ser redistribuído.


## Pesquisa comparativa
- [Centro de pesquisa: WOWS e War Thunder Naval](docs/pesquisa/README.md)
- [Matriz de requisitos](docs/pesquisa/MATRIZ.md)
- [Direção visual](docs/pesquisa/OCEANO-3D.md)
