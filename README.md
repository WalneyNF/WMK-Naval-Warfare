# WMK Naval Warfare — 0.6.0 Naval Simulation World

<p align="center"><img src="assets/branding/logo.svg" width="750" alt="WMK Naval Warfare"></p>

**Autor:** Walney Moreira Klein — [walneyk@hotmail.com](mailto:walneyk@hotmail.com) · [WalneyNF](https://github.com/WalneyNF) · Copyright © 2026. **[Licença MIT](LICENSE)**: uso, modificação, distribuição e comercialização permitidos, preservando o aviso de copyright e o texto da licença. Software sem garantias.

## 🚢 BAIXE AGORA — WMK Naval Warfare 0.6.0

| Versão | Situação | Download |
|---|---|---|
| **0.6.0** | **Versão recomendada para testes** | **[⬇ Baixar ZIP 0.6.0](https://github.com/WalneyNF/WMK-Naval-Warfare/releases/download/0.6.0/WMK-Naval-Warfare-v0.6.0.zip)** |
| 0.3.5 | Versão histórica | [Baixar ZIP 0.3.5](https://github.com/WalneyNF/WMK-Naval-Warfare/releases/download/3.5/WMK-Naval-Warfare-v0.3.5.zip) |

> **Importante:** baixe o ZIP anexado à Release (Assets), não o arquivo automático Source code. A tag 0.6.0 referencia um snapshot anterior; o README atualizado e os experimentos estão na [branch main](https://github.com/WalneyNF/WMK-Naval-Warfare/tree/main).

[![Baixar versão 0.6.0](https://img.shields.io/badge/Download-0.6.0-238636?style=for-the-badge&logo=github)](https://github.com/WalneyNF/WMK-Naval-Warfare/releases/download/0.6.0/WMK-Naval-Warfare-v0.6.0.zip)

**[Baixar WMK-Naval-Warfare-v0.6.0.zip](https://github.com/WalneyNF/WMK-Naval-Warfare/releases/download/0.6.0/WMK-Naval-Warfare-v0.6.0.zip)** · [Página da Release 0.6.0](https://github.com/WalneyNF/WMK-Naval-Warfare/releases/tag/0.6.0) · [Todas as versões](https://github.com/WalneyNF/WMK-Naval-Warfare/releases)

A versão 0.6.0 está disponível para testes públicos como **pré-release**. Inclui a Academia Naval, o estaleiro procedural, câmeras configuráveis, novos laboratórios e melhorias nos modelos 3D e no oceano. O jogo é gratuito e de código aberto, sob licença MIT.

Na página da Release, abra **Assets** e escolha o arquivo `WMK-Naval-Warfare-v0.6.0.zip`. Prefira esse pacote ao arquivo automático *Source code (zip)* se desejar testar a distribuição publicada.

## Instalação e execução no Windows

1. Baixe o ZIP da Release 0.6.0 no link acima.
2. Clique com o botão direito no arquivo e selecione **Extrair Tudo**. Escolha uma pasta nova.
3. Se necessário, instale [Python 3 para Windows](https://www.python.org/downloads/windows/) e marque **Add Python to PATH**.
4. Feche servidores de versões anteriores. Na pasta extraída, execute `INICIAR-SERVIDOR.bat`.
5. Acesse [http://127.0.0.1:8060/](http://127.0.0.1:8060/) no navegador. Mantenha a janela do servidor aberta durante o jogo.
6. Confira a versão 0.6.0 no cabeçalho e escolha uma embarcação ou abra **ACADEMIA** para acessar os treinamentos e estúdios. Acesso direto: [Academia Naval](http://127.0.0.1:8060/academy.html).
7. Para encerrar o servidor, pressione Ctrl+C na janela do terminal.

**Controles rápidos:** F7 — Camera Studio; F8 — câmeras navais; V — câmeras aéreas; roda do mouse — zoom; F6 — instrumentos; F2/F3 — organização e recuperação dos painéis.

**Requisitos:** navegador com WebGL habilitado e Python 3. Node.js é opcional, apenas para executar `npm test`. Se aparecer uma versão antiga, verifique a porta e pressione Ctrl+F5. Não abra `index.html` diretamente pelo explorador: o jogo carrega módulos e arquivos JSON via HTTP.

## 🧪 Experimentos — pesquisa e desenvolvimento gráfico

A pasta [`experimentos/`](experimentos/) é o laboratório de pesquisa e desenvolvimento do **WMK Naval Warfare**. Seu objetivo é estudar, experimentar e validar novas técnicas para melhorar a qualidade visual dos modelos 3D do jogo, sem depender exclusivamente da modelagem manual e sem copiar assets de outros jogos.

Os experimentos são desenvolvidos separadamente do jogo principal para comparar resultados, documentar os algoritmos, medir a complexidade das malhas e preparar tecnologias reutilizáveis antes de incorporá-las à frota naval e aérea.

| Área de pesquisa | Objetivo |
|---|---|
| Modelagem 3D procedural | Construir cascos, fuselagens, asas, rotores e componentes por programação |
| Geometria e otimização | Estudar superfícies curvas, normais, topologia, LOD e quantidade de triângulos |
| Materiais PBR | Criar metal, vidro, pintura, borracha e outras superfícies com propriedades ajustáveis |
| Texturas procedurais | Gerar mapas de cor, rugosidade, metalicidade, altura e normais por algoritmos matemáticos |
| Editor de materiais por nós | Combinar operações, parâmetros e texturas em grafos reutilizáveis |
| Materiais por peça | Aplicar materiais independentes à fuselagem, vidros, rodas, rotores e outros componentes |
| Blender e Unreal Engine | Estudar as técnicas e os fluxos de trabalho desses editores para desenvolver ferramentas próprias |
| IA e automação | Investigar a geração, inspeção e revisão de modelos e materiais por agentes especializados |
| Exportação e integração | Preparar assets em GLB, PNG e JSON para futura utilização no jogo |

### WMK AI Asset Factory / Material Studio

O Asset Factory é o protótipo experimental de produção gráfica do projeto. A revisão local 0.3.1 inclui um comparador de modelos 3D, editor de materiais PBR, editor de nós em aba própria, seleção de peças individuais e exportação de texturas e modelos. O H-42 Horizonte é o primeiro modelo de referência para os testes comparativos.

### Estudos e exemplos disponíveis no repositório

- [Laboratório de materiais](experimentos/material-studio/README.md)
- [Fundamentos matemáticos dos materiais e texturas](experimentos/material-studio/FUNDAMENTOS.md)
- [Estudo do Shader Editor do Blender](experimentos/material-studio/BLENDER.md)
- [Estudo do Material Editor da Unreal Engine](experimentos/material-studio/UNREAL.md)
- [Exemplos de grafos de materiais em JSON](experimentos/material-studio/grafos/)
- [Exemplos Python para Blender](experimentos/material-studio/blender/gerar_materiais.py)
- [Arquitetura e planejamento](experimentos/material-studio/ARQUITETURA.md)
- [Fontes oficiais da pesquisa](experimentos/material-studio/FONTES.md)

**Estado atual:** a pesquisa e os exemplos estão publicados nesta pasta. O código completo do Asset Factory 0.3.1 ainda depende de sincronização. Os materiais experimentais não são aplicados automaticamente às embarcações da Release 0.6.0.

O objetivo é elevar gradualmente a qualidade gráfica do WMK Naval Warfare, mantendo identidade visual própria, desempenho adequado e documentação que permita a outros desenvolvedores aprender, reproduzir e contribuir com os experimentos.


### WMK Game Engine Lab 1.0.0 — Blender Bridge

Nova distribuição experimental com 12 abas: cena, modelagem, materiais PBR por peça, texturas/UV, física 3D, animação, lógica/SDK, Blender Bridge, editor de nós, comparador, física 1D e documentação. São 133 arquivos e 65 testes automatizados aprovados no pacote local. Blender real e WebGL ainda precisam de validação no Windows. Consulte a [documentação do laboratório](experimentos/game-engine-lab/README.md) e o [roadmap](experimentos/game-engine-lab/ROADMAP.md). A distribuição completa 1.0.0 está no ZIP de testes; a publicação integral do código e assets no fork permanece pendente. O jogo e a Release 0.6.0 permanecem separados.

## Novidades

- Quatro cascos procedurais com perfis próprios e normais suavizadas, LOD por qualidade; submarino suavizado; asas volumétricas e detalhes materiais nas aeronaves.
- Escala visual no porto/voo, zoom, FOV, altura e suavização, presets JSON.
- Cinco laboratórios adicionais: [estaleiro](labs/nextgen.html?lab=shipyard), [mundo](labs/nextgen.html?lab=world), [elevador 3D](labs/nextgen.html?lab=deck3d), [helicóptero individual](labs/nextgen.html?lab=heli), [submarino](labs/nextgen.html?lab=sub).
- Espuma, iluminação e esteiras leves revisadas. 162 testes automatizados aprovados; HTTP validado. Chromium bloqueou a validação visual. Os novos laboratórios ainda são independentes do estado da partida.

[Manual 0.6.0](docs/manual-0.6.0.html) · [Roadmap](roadmap.html) · [Arquitetura e referência](docs/NEXTGEN-ARQUITETURA.md) · [Testes](docs/TESTES-0.6.0.txt)

## Histórico preservado

<p align="center"><img src="assets/branding/logo.svg" width="750" alt="WMK Naval Warfare"></p>

# WMK Naval Warfare 0.5.0 — Naval Academy & Studio

**Versão experimental integrada.** 9 modalidades de treinamento, 50 objetivos mensuráveis, 8 laboratórios complementares e academia conectada ao jogo. 150 testes automatizados aprovados; validação visual pendente.

[![Licença MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-green.svg)](LICENSE)

**Autor e desenvolvedor: Walney Moreira Klein — [walneyk@hotmail.com](mailto:walneyk@hotmail.com) — [WalneyNF](https://github.com/WalneyNF). Copyright © 2026.**

O projeto é open source sob [Licença MIT](LICENSE). Uso, estudo, modificação e distribuição comercial são permitidos, preservando aviso de copyright e texto da licença. Sem garantias.

## Como executar a 0.5.0
1. Extraia o pacote em pasta nova. Instale Python 3 se necessário, com PATH habilitado.
2. Encerre servidores antigos. Execute `INICIAR-SERVIDOR.bat`.
3. Acesse http://127.0.0.1:8050/ e clique **ACADEMIA**. O acesso direto é http://127.0.0.1:8050/academy.html.
4. Escolha classe, objetivo, clima visual, horário, ondas, contatos e qualidade. Clique INICIAR EXERCÍCIO 3D. Em aviação, aguarde decolagem automática.
5. Shift+F9 mostra/oculta objetivos; P pausa; F2 edita layout; F3 recupera painéis; F6 instrumentos. Volte à academia para ver progresso.
6. Node.js opcional: `npm test` ou `TESTAR.bat`.

## Documentação
- [Academia](academy.html) · [Manual 0.5.0](docs/manual-0.5.0.html) · [Roadmap](roadmap.html)
- [Arquitetura e contratos JSON](docs/ACADEMIA-ARQUITETURA.md) · [Originalidade](docs/ORIGINALIDADE.md) · [Testes](docs/TESTES-0.5.0.txt)
- [Presets de treinamento](data/exercises/) · [Estudo NAM Atlântico](docs/REFERENCIAS-NAM-0.3.9.html)

**Escopo:** elevador de logística 2D isolado; presets de clima visuais; física arcade compartilhada. Ainda não concluídos interiores 3D, controle individual completo, editor de regras livre, campanhas, todos os exercícios propostos e integração física do hangar. Sem multiplayer. A versão 0.5.0 é um marco histórico do desenvolvimento; para testar a distribuição publicada mais recente, consulte a [Release 0.6.0](https://github.com/WalneyNF/WMK-Naval-Warfare/releases/tag/0.6.0).

---
## Histórico das versões anteriores

# WMK Naval Warfare — 0.3.9 | Convés e helicópteros

**Autor:** Walney Moreira Klein — [walneyk@hotmail.com](mailto:walneyk@hotmail.com) · [WalneyNF](https://github.com/WalneyNF) · [Licença MIT](LICENSE).

- Dois helicópteros fictícios no Delta: H-12 Brisa (patins, rotor de três pás), H-42 Horizonte (rodas, rotor de quatro pás). Mesma lógica coletiva de voo; novos modelos e materiais.
- Poseidon: duas marcas de pouso, bordas segmentadas, janelas, painéis laterais decorativos e veículo de apoio estático.
- [Laboratório 3D de helicópteros](labs/helicopters.html) — modelos do jogo com órbita, zoom e rotação do rotor.
- [Análise das 39 capturas](docs/REFERENCIAS-NAM-0.3.9.html) · [Manual](docs/manual-0.3.9.html) · [Testes](docs/TESTES-0.3.9.txt).
- Abra `INICIAR-SERVIDOR.bat` em pasta nova e acesse http://127.0.0.1:8039/. Laboratório: http://127.0.0.1:8039/labs/helicopters.html.
- Elevadores funcionais, hangar navegável, veículos e equipes dinâmicos permanecem planejados. Nenhuma captura ou marca de terceiros foi incorporada ao pacote.

---

# WMK Naval Warfare — 0.3.8 | Naval Operations

![WMK Naval Warfare](assets/branding/logo.svg)

**Licença [MIT](LICENSE) — Walney Moreira Klein — [WalneyNF](https://github.com/WalneyNF) — [walneyk@hotmail.com](mailto:walneyk@hotmail.com). Copyright © 2026.** Uso, modificação e distribuição permitidos nos termos da MIT; preserve o aviso e o texto da licença.

**0.3.8 — desenvolvimento experimental:** melhorias procedurais das cinco classes e aeronaves, água, central do Poseidon com radar de camadas e atividades de gestão, lastro/trim do Leviathan e foguete arcade com estoque independente. 129 testes aprovados; visual e desempenho no Windows pendentes. O pacote local ainda não é uma Release do GitHub.

## Executar no Windows
Extraia o ZIP em pasta nova, instale Python 3 se necessário, encerre servidores anteriores e execute `INICIAR-SERVIDOR.bat`. Abra http://127.0.0.1:8038/. F1 ajuda; F2 edita painéis; F3 recupera visibilidade. Shift+F8 central Poseidon, Shift+F6 radar. Submarino C/F; 5 foguete arcade. Node.js opcional para `npm test`.

A Release pública 3.5 permanece disponível: [Download oficial](https://github.com/WalneyNF/WMK-Naval-Warfare/releases/tag/3.5).

## Pesquisa e documentação
- [Dossiê naval (HTML)](docs/PESQUISA-NAVAL-0.3.8.html)
- [Registro de originalidade e decisões](docs/ORIGINALIDADE.md)
- [Roadmap completo](roadmap.html)
- [Manual 0.3.8](docs/manual-0.3.8.html)
- [Testes](docs/TESTES-0.3.8.txt)

Todos os equipamentos são ficcionais e não reproduzem procedimentos operacionais reais. Não se afirma equivalência gráfica a jogos comerciais nem originalidade jurídica comprovada.

---

<p align="center"><img src="assets/branding/logo.svg" width="750" alt="WMK Naval Warfare"></p>

# WMK Naval Warfare — 0.3.7 experimental

**Release publicada:** [Baixar 0.3.5 (ZIP)](https://github.com/WalneyNF/WMK-Naval-Warfare/releases/download/3.5/WMK-Naval-Warfare-v0.3.5.zip) · [Releases](https://github.com/WalneyNF/WMK-Naval-Warfare/releases).

[![Licença MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-green.svg)](LICENSE)

**Autor e desenvolvedor:** Walney Moreira Klein — [walneyk@hotmail.com](mailto:walneyk@hotmail.com) · [WalneyNF](https://github.com/WalneyNF). Copyright © 2026. [Licença MIT](LICENSE): uso, modificação e distribuição permitidos com preservação dos avisos de autoria e licença.

## Instalação no Windows
1. Baixe e extraia todo o ZIP em uma pasta nova.
2. Instale [Python 3](https://www.python.org/downloads/windows/) se necessário, marcando Add Python to PATH.
3. Encerre servidores anteriores; execute `INICIAR-SERVIDOR.bat` na pasta extraída.
4. Na versão 0.3.7, abra http://127.0.0.1:8037/ se não abrir automaticamente. Na release 0.3.5, use a porta 8035.
5. Mantenha o servidor aberto durante o jogo. Ctrl+C encerra. Node.js é necessário somente para `npm test`.
6. Confira a versão no cabeçalho. Não abra index.html diretamente. Exporte/importe o layout para migrar entre portas.

## Novidades 0.3.7

- Submarino: C mergulha e F emerge em passos de 10 m; E/Q permanecem como atalhos alternativos. X não altera profundidade.
- Aeronaves: C/X continuam subida/descida; F continua retorno.
- Caças: animação cosmética de inclinação e recuperação com acompanhamento suave das câmeras externas. Sem alteração da física ou dos equipamentos virtuais.
- 121 testes automatizados aprovados; validação gráfica pendente.
- [Manual 0.3.7](docs/manual-0.3.7.html) · [Análise das referências](docs/REFERENCIAS-WOWS-0.3.7.md) · [Relatório](docs/TESTES-0.3.7.txt)

## Novidades 0.3.6
- Torpedos aéreos: fase visual de entrada na água separada do alcance arcade. O percurso na água começa após a entrada; a faixa verde possui o mesmo comprimento configurado no catálogo.
- Alcances fictícios iniciais: Bravo 4 km, Atlantis 8 km e Orion 12 km. São escolhas de balanceamento, não especificações de equipamentos reais. 20 km pode ser configurado no catálogo, mas não foi atribuído a uma classe neste teste. O mapa atual tem aproximadamente 7,8 km de lado de área navegável; alcances maiores ultrapassam seus limites.
- W/S conferido nos quatro grupos: segurando W a potência aumenta e segurando S diminui; ao soltar, a potência permanece na última posição. Aviões mantêm mínimo arcade de 25% da velocidade máxima; helicópteros podem parar. Só funciona sob controle manual em voo.
- 115 testes automatizados aprovados; validação visual no Windows pendente.
- [Manual 0.3.6](docs/manual-0.3.6.html) · [Roadmap](roadmap.html) · [Relatório](docs/TESTES-0.3.6.txt).

## Histórico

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
