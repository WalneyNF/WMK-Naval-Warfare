# Pesquisa submarina — WMK Naval Warfare 0.2.2
Autor do projeto: Walney Moreira Klein — walneyk@hotmail.com. Consulta: 30/11/2026.

## Escopo
Referências públicas de oceanografia e mecânicas de videogame. O WMK é um jogo fictício; não reproduz procedimentos de emprego de armamentos, parâmetros militares reais, cálculos de tiro ou algoritmos de orientação reais. Não há acesso ao código proprietário do WOWS ou War Thunder.

## 1. Acústica e exploração
A NOAA descreve o sonar ativo como emissão de um sinal sonoro e recepção dos ecos; o passivo recebe sons do ambiente sem emitir seu próprio sinal. Sonar também é usado para estudar o fundo do mar, mapear obstáculos e pesquisar habitats. A interpretação depende de processamento de sinais e condições ambientais. A oceanografia naval destaca a importância de cartas subaquáticas e do ambiente oceânico para navegar com segurança.

Em submarinos reais, a operação envolve sensores, sistemas computacionais e comunicação entre tripulantes. Há armamentos com sistemas de orientação próprios; alguns empregam sensores acústicos. A ficha pública da Marinha dos EUA confirma a existência de orientação acústica e controle digital. Isso não equivale à marca de sonar do WOWS. Os sistemas reais e suas limitações variam; este documento não descreve soluções de ataque.

## 2. World of Warships
A wiki oficial descreve a marcação por sonar como uma mecânica do videogame que habilita a assistência dos torpedos acústicos. A marca pode ocorrer antes ou depois do lançamento no jogo de referência. O WMK utiliza uma regra arcade mais simples: contato selecionado, marca temporária criada pela ação do sonar, equipamento virtual disponível. Selecionar não é marcar. O botão direito não seleciona contatos no Leviathan. O modelo de orientação fictício anterior foi preservado, sem introduzir cálculos operacionais.

## 3. War Thunder
A série de testes de submarinos foi abordada no documento SUBMARINO-0.1.9.md. Não presumimos disponibilidade permanente nem reprodução da implementação interna. Nesta revisão, a pesquisa técnica nova concentrou-se em fontes NOAA e na documentação WOWS, não em novas verificações de War Thunder.

## 4. Interface e workspace
Todos os dez painéis cadastrados têm estado independente (x, y, w, h, hidden). O mesmo gerenciador é usado pelas cinco classes. F2 pausa a simulação e libera o mouse; barra superior move, canto inferior direito redimensiona, X oculta. Alterações salvas em localStorage. F3 mostra painéis aplicáveis; PAINÉIS > RESETAR LAYOUT limpa posições e dimensões. O retículo, barra de navegação e menu de controle não são painéis flutuantes. O sonar dispõe de largura inicial de 320 px e rolagem; as dimensões podem ser alteradas.

## 5. Mundo subaquático
O fundo usa malha procedural de alturas da função de profundidade já presente. A vida visual usa sementes determinísticas de células próximas ao jogador; peixes movem-se em cardumes estilizados, algas oscilam e rochas decoram o fundo. Não há IA ecológica, física de fluidos, colisões por animal/rocha ou simulação acústica. O shader usa neblina dependente da distância e iluminação estilizada. Preset baixo reduz número de entidades decorativas.

## 6. Referências consultadas
- NOAA Ocean Exploration — Sonar: https://oceanexplorer.noaa.gov/technology/sonar/
- NOAA Ocean Exploration — Seafloor Mapping: https://oceanexplorer.noaa.gov/explainers/mapping/
- US Navy — descrição pública geral de sistemas acústicos: https://www.navy.mil/Resources/Fact-Files/Display-FactFiles/Article/2167907/mk-48-heavyweight-torpedo/
- Naval Meteorology and Oceanography Command — oceanografia e navegação: https://www.cnmoc.usff.navy.mil/Press-Room/News-Stories/Article/3319762/us-naval-oceanography-pathfinders-of-the-american-military-part-ii/
- World of Warships Wiki — Torpedoes: https://wiki.worldofwarships.com/Ship:Torpedoes
- World of Warships Wiki — Modules: https://wiki.worldofwarships.com/Ship:Modules
