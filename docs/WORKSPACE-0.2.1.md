# Workspace naval 0.2.1 — painéis móveis
Autor: Walney Moreira Klein — walneyk@hotmail.com. Licença MIT.

## Uso
1. Abra o porto ou treinamento. Clique em PAINÉIS no cabeçalho ou pressione F2.
2. F2 abre o modo de edição, pausa a simulação e libera o cursor. Arraste a barra que aparece acima de cada painel. O X da barra oculta o painel.
3. F2 ou Esc encerra a edição. Clique no mar para recuperar a captura do mouse no treinamento.
4. PAINÉIS permite escolher a visibilidade de cada painel; MOSTRAR TODOS (F3) recupera os ocultados; RESETAR LAYOUT recupera a disposição original.
5. A posição e visibilidade são salvas no localStorage do navegador. A visibilidade contextual continua valendo: painel de profundidade só aparece para submarinos e o painel de contato de superfície só quando há contato aplicável.

| Atalho | Painel |
|---|---|
| Shift+1 | Ficha da embarcação |
| Shift+2 | Catálogo |
| Shift+3 | Missão/placar |
| Shift+4 | Navegação/integridade |
| Shift+5 | Profundidade/autonomia |
| Shift+6 | Equipamentos |
| Shift+7 ou M no treino | Radar/mapa/sonar |
| Shift+8 | Contato de superfície |
| Shift+9 | Contatos submarinos |
| Shift+0 | Legenda de controles |

A barra principal e o retículo não são janelas móveis, para preservar navegação e coerência do controle. Não há docking, redimensionamento livre ou perfis por classe nesta versão. A simulação fica pausada enquanto o menu ou a edição estiver aberto. Se os painéis ficarem ocultos, F3 restaura a visibilidade contextual.

## Sonar arcade do Leviathan
- C/X selecionam profundidade em passos de 10 m; W/S potência, A/D leme, Espaço observação/periscópio.
- 3 seleciona sonar; clique esquerdo emite um pulso fictício, L alterna ativo/passivo, Tab ou botão direito alterna contatos inimigos disponíveis. O painel informa se o pulso está disponível, em curso ou em recarga. Os três modos do painel tático do submarino usam a mesma lista de contatos do jogo nesta revisão.
- A academia pede mergulho a 20 m, pulso e retorno à superfície. O sonar não é um modelo acústico real: a lista é calculada pela proximidade das entidades virtuais; o modo ativo não emite pulsos automaticamente. A câmera acima da água tem identificação visual independente.
- 1, 2 e 4 selecionam equipamentos fictícios; Z alterna a proa/popa. O equipamento guiado arcade exige uma marca virtual vigente. J alterna som; R reparo virtual.
- Próximos passos: perfis de layout, encaixe de painéis, melhor visualização dos estados dos contatos e feedback audiovisual da academia. Não fazem parte desta versão.

## Validação
66 testes de unidade (incluindo seis novos do estado de layout), sintaxe dos módulos e IDs HTML únicos verificados. Arraste, captura de mouse e desenho WebGL ainda precisam de validação visual no navegador Windows.
