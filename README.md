<p align="center"><img src="assets/branding/logo.svg" width="750" alt="WMK Naval Warfare"></p>

# WMK Naval Warfare — Release 3.5 (v0.3.5)

Simulador naval 3D experimental para navegador, com cinco classes de navios, submarinos e aviação embarcada. Código aberto sob licença MIT.

[![Licença MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-green.svg)](LICENSE)

## Autor e créditos

**Walney Moreira Klein** — idealizador e desenvolvedor do WMK Naval Warfare.

- GitHub: [WalneyNF](https://github.com/WalneyNF)
- E-mail: [walneyk@hotmail.com](mailto:walneyk@hotmail.com)
- Copyright © 2026 Walney Moreira Klein.

## Licença MIT — código aberto

Este projeto é distribuído sob a **[Licença MIT](LICENSE)**. É permitido utilizar, estudar, copiar, modificar, publicar, distribuir e comercializar o software, inclusive em projetos comerciais, desde que o aviso de copyright e o texto da licença sejam preservados em todas as cópias ou partes substanciais do software. O software é fornecido sem garantias, conforme o arquivo LICENSE.

Contribuições, forks e melhorias são bem-vindos. Ao redistribuir o projeto, preserve os avisos de autoria e licença exigidos pela MIT.

## Pesquisa e experimentos de modelagem

O [WMK Material Studio](experimentos/material-studio/README.md) reúne pesquisa comparativa de Blender e Unreal, exemplos JSON e script Python para Blender. O editor experimental integra a linha de desenvolvimento do Naval Warfare; o ZIP da Release 3.5 permanece histórico. A publicação integral dos pacotes locais 0.6.0 e Asset Factory 0.3.1 será identificada separadamente.

## Download e instalação no Windows

**[⬇ Baixar WMK Naval Warfare v0.3.5.zip](https://github.com/WalneyNF/WMK-Naval-Warfare/releases/download/3.5/WMK-Naval-Warfare-v0.3.5.zip)** · [Página da Release 3.5](https://github.com/WalneyNF/WMK-Naval-Warfare/releases/tag/3.5)

1. Baixe o ZIP acima (não é necessário baixar o código-fonte separadamente).
2. Clique com o botão direito no ZIP, escolha **Extrair Tudo** e extraia para uma pasta nova.
3. Caso não possua Python 3, instale-o em [python.org](https://www.python.org/downloads/windows/) e marque **Add Python to PATH** no instalador.
4. Feche servidores de versões antigas. Na pasta extraída, execute **INICIAR-SERVIDOR.bat**.
5. O navegador deverá abrir automaticamente em [http://127.0.0.1:8035/](http://127.0.0.1:8035/). Caso contrário, abra esse endereço manualmente.
6. Confira a versão 0.3.5 no cabeçalho, selecione uma embarcação e inicie o treinamento. Mantenha a janela do servidor aberta durante o jogo; Ctrl+C encerra o servidor.
7. Não execute o index.html diretamente pelo explorador, pois o projeto carrega módulos e arquivos JSON via HTTP.

### Controles rápidos — Porta-aviões

| Tecla | Função |
|---|---|
| 1 / 2 / 3 / 4 | Caças / torpedeiros / bombardeiros / helicópteros |
| Enter | Decolar grupo |
| W / S | Aumentar / reduzir potência |
| A / D, Q / E | Inclinação / guinada |
| C / X | Subir / descer |
| Espaço / clique esquerdo | Modo / equipamento arcade |
| F | Retornar |
| V / roda do mouse | Alternar câmera / zoom |
| F6 | Mostrar ou ocultar instrumentos |
| F2 / F3 | Editar layout / recuperar painéis |

Se o navegador mostrar uma versão antiga, confira o endereço e pressione Ctrl+F5. Para preservar layouts, exporte o JSON no menu PAINÉIS antes de trocar a porta. Node.js é opcional e necessário apenas para executar os testes (`npm test` ou `TESTAR.bat`).

**Status:** pré-release experimental; 112 testes automatizados aprovados, validação gráfica no Windows ainda pendente. [Manual](docs/manual-0.3.5.html) · [Roadmap](roadmap.html) · [Licença MIT](LICENSE).

## Histórico de desenvolvimento

# Atualização 0.3.5 — Esquadrões exclusivos e câmeras

- 1 Caças / Alpha: foguetes arcade; 2 Torpedeiros / Bravo: exclusivamente torpedos arcade; 3 Bombardeiros / Charlie: exclusivamente bombas arcade; 4 Helicópteros / Delta: suporte. Sem classe multifunção.
- Enter prepara e assume o grupo ao atingir voo; 1–4 assume grupo já em voo. Tab alterna comando naval/aéreo. Espaço ativa/desativa o modo; clique no cenário aciona o equipamento virtual. F retorna.
- F6 oculta/reabre instrumentos; Shift+F6 continua sendo radar aéreo. V alterna seis câmeras; roda ajusta zoom. F2 edita os painéis.
- O BAT abre http://127.0.0.1:8035/; encerre o servidor anterior. Nova origem HTTP: o layout salvo na porta anterior não migra sozinho; exporte/import JSON se necessário.
- 112 testes Node aprovados. HTTP 200 com Cache-Control no-store. Validação gráfica bloqueada pelo Chromium.
- [Manual 0.3.5](docs/manual-0.3.5.html) · [Roadmap](roadmap.html)

---

# WMK Naval Warfare — 0.3.2 Air Exercises

**Nova revisão:** câmera afastada, instrumentos compactos na base, 14 painéis flexíveis, modos de exercício por Espaço e acionamento por clique. Consulte [manual 0.3.2](docs/manual-0.3.2.html) e [roadmap](roadmap.html). A versão 0.3.1 permanece documentada abaixo.

# WMK Naval Warfare — 0.3.1 Flight Instruments

**0.3.1:** arfagem C/X de ±15°, retorno gradual ao nível, instrumentos de voo e telemetria do variômetro. [Manual 0.3.1](docs/manual-0.3.1.html) · [Conceito de exercícios aéreos](docs/AIR-EXERCISES.md).

**Base 0.3.0:** 11 aeronaves, quatro grupos independentes, controle coletivo, retorno automático, radar aéreo e workspace. [Roadmap](roadmap.html) · [Manual](docs/manual-0.3.0.html) · [Especificação](docs/CARRIER-DESIGN.md) · [Carrier Lab](labs/carrier.html).

O roteiro 0.3.x está em desenvolvimento. Desde 0.3.2, os equipamentos aéreos registram HP virtual por regras arcade.

---

<p align="center"><img src="assets/branding/logo.svg" width="900" alt="WMK Naval Warfare"></p>

**Versão histórica 0.2.2 — Ocean Workspace.** Painéis móveis e redimensionáveis com salvamento automático, contatos submarinos e ambiente subaquático procedural. [Manual](docs/manual-0.2.2.html) · [Pesquisa](docs/PESQUISA-SUBMARINA-0.2.2.md) · [74 testes](docs/TESTES-0.2.2.txt).

# WMK Naval Warfare — 0.2.2 experimental

Protótipo de simulador naval 3D original, inspirado no gênero de World of Warships, sem vínculo com seus desenvolvedores. MIT. Autor: **Walney Moreira Klein — walneyk@hotmail.com** ([WalneyNF](https://github.com/WalneyNF)).

## Executar no Windows
1. Extraia o ZIP inteiro.
2. Execute `INICIAR-SERVIDOR.bat`. Requer Python 3. O navegador abre em http://127.0.0.1:8080/ após o servidor iniciar.
3. Selecione Atlantis, Atlas, Orion, Leviathan ou Poseidon e clique em INICIAR TREINAMENTO.
4. Para encerrar, pressione Ctrl+C no terminal. Se a porta estiver ocupada, altere PORT no BAT.

Sem npm install, CDN ou internet. WebGL 1 nativo. Se não houver WebGL, verifique a aceleração gráfica do navegador e drivers. Preset baixo reduz resolução. Não há benchmark na GT 710.

## Controles
W/S: potência por etapas; A/D: leme; mouse capturado: mira/câmera; arrastar no porto: câmera orbital; roda: zoom; botão esquerdo: salva virtual apenas das torres livres, alinhadas e carregadas; botão direito: trava/libera ponto fixo; espaço/C: alterna binóculo; Esc: libera mouse; clique no mar: recaptura; 1: artilharia; 3: torpedos virtuais (Atlantis e Orion); V: largura da faixa virtual; M: mapa; P: pausa; F1: ajuda. Porto retorna à seleção. Quatro adversários e quatro aliados móveis; a distância no binóculo corresponde ao ponto de mira virtual. A velocidade exibida inclui a do próprio navio e a do inimigo selecionado, quando houver.

## Implementação
Cinco navios procedurais, cascos por estações, conveses, torres, mastros, radares, chaminés, botes e corrimãos; mar GLSL, iluminação, ilhas, docas, esteiras estilizadas; física cinemática em passo fixo de 60 Hz, navegação, recarga individual, colisões simplificadas, minimapa e treino. Modelos low-poly originais, não cópias de modelos proprietários.

## Testes
Execute `TESTAR.bat` (Node.js 18+) ou `npm test`. 74 testes automatizados passaram no ambiente de desenvolvimento (versão 0.2.2). A interface WebGL e o arraste dos painéis não puderam ser validados visualmente: Chromium não concluiu a inicialização. Verificação manual necessária.

[Manual do submarino 0.2.0](docs/manual-0.2.0.html) · [Workspace 0.2.1](docs/WORKSPACE-0.2.1.md). Próximas etapas: aperfeiçoar oceano, modelos, mira, aperfeiçoar patrulhas, equipamentos, pesquisa, comandantes e editores. Sem multiplayer nesta versão.

Licença [MIT](LICENSE). As marcas de terceiros pertencem aos respectivos titulares.

## Correção 0.1.1
Precisão mediump explícita e idêntica para water, time, n e p nos dois shaders GLSL. Testes de simulação aprovados; validação gráfica local bloqueada por EGL.

## Correção 0.1.2
Leme A/D corrigido, câmera independente do casco, mira projetada por torre, convergência gradual, captura do mouse, trava de ponto, salva conjunta e escala visual no binóculo. A escala é estilizada, não calibrada.

## Versão 0.1.3
- Cada classe tem JSON próprio em data/ships, com posição, setor virtual, velocidade angular e recarga por torre.
- Setores de rotação conservadores bloqueiam torres voltadas para a superestrutura. Não há teste geométrico completo da malha.
- Apenas torres aptas participam da salva; cada uma recarrega de forma independente.
- Quatro inimigos e dois aliados em patrulha, nomes, HP, distância, minimapa ampliado e identificação por cores.
- Botão direito trava o ponto de mira (vermelho) e destaca o inimigo próximo ao centro quando houver. Não é rastreamento automático.
- Régua do binóculo estilizada, não calibrada.

## Versão 0.1.4
- Todas as torres acompanham a mira individualmente, inclusive as traseiras. O bloqueio de disparo permanece nos setores virtuais proibidos.
- Salva lateral de quatro torres do Atlantis confirmada em teste; cada torre cria seu próprio projétil virtual, dano e recarga.
- Atlantis e Orion têm lançadores virtuais independentes configurados no JSON; Atlas não possui lançadores.
- Tecla 1: artilharia; 3: torpedos; V: dispersão visual; clique esquerdo: ação selecionada.
- 20 testes aprovados. Validação gráfica Windows pendente.

## Pesquisa comparativa
[Documentação de pesquisa no GitHub](https://github.com/WalneyNF/WMK-Naval-Warfare/tree/main/docs/pesquisa) • [Resumo offline](docs/pesquisa/README.md).

## Versão 0.1.5
- Atlantis e Orion: dois lançadores, cinco entidades virtuais por lado e recargas separadas.
- Modo 3: faixa retangular somente no lado ativo, deslocada do casco; V alterna a largura.
- Animação visual de lançamento, contato com a água, espuma e percurso com duração limitada pelo parâmetro fictício `projectile.range`.
- Dano virtual definido por tipo no JSON; cada entidade aplica seu próprio dano e é removida no impacto.
- Mira branca e câmera usam o mesmo ponto 3D; projéteis virtuais percorrem o segmento até esse ponto, sem continuar além.
- 25 testes automatizados aprovados. O sistema continua arcade; não representa balística real.

## Versão 0.1.6
- Ghost Preview: selecione um adversário com botão direito no modo 3. O modelo verde semitransparente mostra uma estimativa de movimento para os próximos 8 segundos, mantendo o rumo e velocidade atuais do bot. Não é um cálculo de interceptação e não altera a mira.
- G ou Configurações: ativa/desativa a assistência, com persistência local.
- Faixa retangular visual curta, afastada do casco: verde quando pronta, vermelha durante recarga. A perspectiva ainda pode fazê-la parecer trapezoidal. A faixa não representa todo o alcance.
- Painéis L1/L2, cinco indicadores de tubos, estado e progresso individual de recarga.
- Minimap maior, rótulos distribuídos e linhas de ligação aos marcadores.
- 30 testes de unidade e regressão. Ver relatório e manual.

## Versão 0.1.7 — correção dos lançadores laterais
- Equipamentos laterais fixos: a faixa retangular 3D acompanha a direção do lançador selecionado e é renderizada com teste de profundidade, em vez de sobrepor o casco via SVG. Verde pronto, vermelho recarregando.
- O mouse seleciona o lado pela direção da câmera; ao olhar para proa/popa mantém o último lado. A trava do inimigo continua independente e preserva a prévia fantasma de 8 segundos.
- Cinco trajetos virtuais paralelos por lado, sem curvar ao mudar a câmera. V altera somente a margem visual da faixa.
- 34 testes automatizados; ver relatório. Validação gráfica no Windows pendente.

## Versão 0.1.8
- Cinco classes com JSON próprio: Atlantis, Atlas, Orion, Leviathan e Poseidon.
- Colisão dos projéteis virtuais usa caixa orientada do casco e verifica o segmento percorrido; primeiro contato remove a entidade e aplica dano. Não é colisão exata por malha.
- Costa com margem conservadora para todo o casco; jogador para, bots retomam patrulha afastando-se da ilha.
- Modo 3: três posições discretas do lançador virtual conforme o mouse. Cada lado conserva recarga própria e faixa de percurso.
- Sem navio fantasma. Contato selecionado por botão direito: painel com HP, velocidade, distância e rumo; losango verde indica prévia de movimento de 8 segundos, não solução de interceptação. G alterna assistência.
- N alterna mapa/radar/sonar estilizado; B alterna escala; H norte/proa fixa; M oculta. O sonar é uma visualização do estado do jogo, não um modelo acústico.
- Leviathan: Q sobe, E desce, W/S e A/D navegam. Profundidade 0–40 m. Câmera externa; sem combate submarino nem cenário subaquático nesta etapa.
- Poseidon: tecla 4 e clique esquerdo alternam quatro aeronaves em patrulha visual; sem combate aéreo nem pouso simulado.
- Bots com potências variadas; 43 testes automatizados. Chromium local bloqueado por política administrativa; validação visual em Windows pendente.

## Versão 0.1.9 — navegação submarina experimental
- C sobe, X mergulha em etapas de 10 m; Q/E continuam como alternativas. Espaço alterna observação; C continua alternando a câmera nos navios de superfície.
- Indicador de profundidade atual/solicitada; câmera externa, periscópio visual em águas rasas e câmera subaquática com névoa e fundo simplificado.
- O sonar continua sendo um painel estilizado de contatos da simulação. Sem armamento submarino nesta versão.
- [Pesquisa comparativa e guia do Leviathan](docs/SUBMARINO-0.1.9.md).

## Versão 0.2.0 — Academia submarina

Protótipo offline com cinco classes. O Leviathan recebe seis tubos independentes, três equipamentos **fictícios de videogame** definidos em `data/ships/leviathan.json`, sonar arcade, painel de contatos, bateria, ar, profundímetro, limite de fundo, observação subaquática e treino de três etapas. Os outros navios preservam os controles anteriores.

- `C/X` sobe/mergulha, `W/S` potência, `A/D` leme, `Espaço` periscópio/observação, roda zoom.
- `1` convencional, `2` guiado arcade, `4` experimental, `Z` banco proa/popa, clique esquerdo usa um tubo disponível.
- `3` seleciona sonar; `Tab` ou clique direito alterna contatos inimigos; clique esquerdo emite pulso virtual; `L` alterna modo ativo/passivo. A marca arcade é temporária e habilita o equipamento 2.
- `J` som, `R` reparo virtual, `T` estado, `N` modo do radar, `P` pausa.

Execute `INICIAR-SERVIDOR.bat`; para os testes use `TESTAR.bat` com Node.js. [Manual 0.2.0](docs/manual-0.2.0.html) · [Relatório de testes](docs/TESTES-0.2.0.txt).

Todos os parâmetros de equipamentos, energia e contatos são abstrações de jogo, não dados de armamento ou de sonar real. A academia está integrada ao treino do Leviathan. O fundo é procedural simplificado e o áudio é sintetizado; não há simulação acústica ou multiplayer. Validação de renderização no Windows ainda pendente.

## Versão 0.2.2 — Ocean Workspace
- F2 libera mouse e pausa; arraste a barra para mover e o canto ↘ para redimensionar qualquer um dos dez painéis registrados. Posição, largura, altura e visibilidade persistem no navegador. F3 restaura visibilidade; PAINÉIS permite resetar.
- Sonar mais largo e alto, com rolagem e identificação explícita de contato selecionado, marca ativa e tempo restante. Tab ou clique no contato com mouse livre seleciona; botão direito não seleciona no Leviathan. A marca arcade é criada exclusivamente pela ação do sonar.
- C/X para mergulho, fundo contínuo procedural, pedras, algas e peixes animados, neblina e iluminação subaquática estilizadas. Fauna e rochas decorativas não possuem colisão individual.
- Sem alteração do modelo de orientação de armamentos virtuais; correção concentrada na interface de seleção/marcação e feedback.

## 0.3.3 — HUD & Visual FX

- Instrumentos em grade compacta; painel redimensionável pelo F2, layout salvo como antes.
- Radar aéreo com navios aliados azuis, inimigos vermelhos e escala automática.
- Aeronaves em voo 65% maiores visualmente; escala original no convés. Câmera revisada.
- Altitudes iniciais arcade: Alpha 380 m, Bravo 650 m, Charlie 480 m, Delta 260 m.
- Fumaça, partículas luminosas, fogo, espuma e números de HP efetivamente removido.
- Efeitos 2D projetados no mundo 3D, sem oclusão de profundidade. Máximo 260 partículas.
- Manual: `docs/manual-0.3.3.html`.

## 0.3.4 — Especialização aérea

| Tecla | Grupo | Equipamento arcade | Altitude inicial |
|---|---|---|---|
| 1 | Alpha — Caças | Foguetes | 380 m |
| 2 | Bravo — Torpedeiros | Torpedos | 480 m |
| 3 | Charlie — Bombardeiros | Bombas | 650 m |
| 4 | Delta — Helicópteros | Suporte (sem equipamento) | 260 m |

Escolha o grupo, Enter para decolar, Tab para assumir, Espaço para ativar/desativar o modo e clique esquerdo para acionar. F para retorno. R não é necessário. Modelo de bombardeiro próprio. Reconhecimento e resgate permanecem planejados.

Manual: `docs/manual-0.3.4.html`.
