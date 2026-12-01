# WMK Poseidon — especificação e sugestões de desenvolvimento

Autor do projeto: Walney Moreira Klein — walneyk@hotmail.com. Licença MIT.

## Visão
Aeroporto flutuante com cinco papéis (comandante, piloto, controlador aéreo, oficial de convés, gerente de operações), IA assumindo tarefas não controladas, cinco classes navais integradas, sistemas independentes, JSON e WebGL leve.

## Esquadrões e controles
Alpha (3 Falcon), Bravo (3 Thunder), Charlie (3 Sentinel), Delta (2 Rescue). Controle coletivo, não apenas do líder. W/S potência, A/D inclinação até 30° com recentramento, Q/E rumo sem inclinação, C/X altitude, F recuperação do grupo, 1–4 seleção, Enter decolar, Tab controle coletivo, V câmera, K captura. Outros grupos continuam em voo. Equipamento R alterna entre as opções fictícias disponíveis; espaço/clique emite efeitos de exercício, cada aeronave tem estoque. Não há dano naval aéreo nesta etapa; valores são parâmetros de jogo.

## Planejamento preservado
- Convés 3D, pistas, elevadores, hangar, torre, estacionamento, iluminação noturna, veículos, tripulação e radares.
- Ciclo de hangar, elevador, preparação, taxiamento, decolagem, voo, retorno, pouso e manutenção.
- Aviação: modelos individuais, combustível, integridade, experiência, instrumentos, câmeras, helicóptero com voo pairado, resgate, transporte e piloto automático.
- Workspace universal: arraste, resize, ocultação, atalhos, autosave, export/import JSON, perfis por função.
- Carrier Tycoon: engenharia, logística, hospital, administração, controle aéreo, manutenção, emergências, clima, falta de recursos e defeitos.
- Academia: convés, taxi, decolagem, altitude/potência, navegação, comando de esquadrão, retorno, pouso, helicóptero, resgate, manutenção, coordenação de grupos.
- Laboratórios: Aircraft Studio, Helicopter Studio, Flight Lab, Carrier Editor, Deck Lab, Hangar Lab, Avionics Lab, Squadron Lab, Weather Lab, Rescue Lab. Cada um com configurações editáveis e documentação.

## 0.3.0 — estado
Base experimental: quatro malhas distintas, 11 entidades visuais, quatro grupos independentes, transições de estados simplificadas, comando coletivo, câmera externa e visão frontal, HUD, radar aéreo, três painéis extras com autosave, import/export de layout, exercício de equipamentos e academia de quatro marcos. Carrier Lab 2D reutiliza o mesmo motor de estados. Ainda não há hangar interno, elevadores funcionais, tripulação, ATC, física de voo detalhada, colisões entre aeronaves, pouso manual, cockpit modelado, resgate, Tycoon, editor ou todos os laboratórios. Consulte roadmap.html.
