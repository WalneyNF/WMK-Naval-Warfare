# Registro de originalidade e decisões — WMK Naval Warfare

Autor e idealizador: Walney Moreira Klein — walneyk@hotmail.com — MIT (código próprio).
Data inicial deste registro: 01/12/2026. Não constitui parecer jurídico, registro de patente ou prova absoluta de inexistência de semelhanças; serve como trilha auditável de desenvolvimento.

## Política de desenvolvimento independente

- Não copiar modelos, texturas, áudio, código, arquivos, interfaces ou marcas de concorrentes. Não redistribuir capturas de referência do usuário.
- Empregar referências públicas de engenharia, aviação e história naval em nível conceitual; registrar fontes no dossiê HTML. Não reproduzir procedimentos militares reais.
- Criar silhuetas, cores, nomes, parâmetros de jogo e UI próprios. Comparar por objetivo de experiência, sem prometer exclusividade mundial de um recurso.
- Registrar data, motivação, alternativas, implementação, testes e estado de cada decisão. Preservar commits e versões para comprovar cronologia; não inventar datas ou autoria de terceiros.
- Revisar licenças dos recursos externos antes da inclusão; a MIT do WMK não licencia marcas e materiais de terceiros.

## Decisões

| ID | Motivação / alternativa | Decisão | Evidência e estado |
|---|---|---|---|
| ADR-001 | Diferenciar aviação sem copiar UI de terceiros | Quatro esquadrões exclusivos, controle coletivo e seis câmeras | `carrier.js`, `air-controls.js`, JSON; base 0.3.5 |
| ADR-002 | Porta-aviões não deve ficar ocioso sem esquadrão | Central de operações com coordenação, oficina e apoio; radar de camadas | `operations.js`, `carrier-ui.js`, `main.js`; protótipo 0.3.8 |
| ADR-003 | Submarino deve comunicar mudança de profundidade | C/F, lastro visual, velocidade vertical, trim e folga do fundo | `subsystems.js`, `subhud.js`; 0.3.8 |
| ADR-004 | Silhueta e leitura visual por classe | Partes artísticas procedurais, independentes de hitboxes e física | `model-details.js`, `gl.js`; primeira etapa 0.3.8 |
| ADR-005 | Futuros submarinos devem dispor de dois tipos de equipamento | Torpedos do jogo e foguete arcade com estoque próprio, sem trajetória física real | `operations.js`, `tests/operations.test.js`; Leviathan 0.3.8 |
| ADR-006 | Jogador quer flexibilidade | Painéis móveis, redimensionáveis, ocultáveis e persistentes, inclusive central | `layout-state.js`, `layout.js`; 15 painéis |
| ADR-007 | GPU antiga | WebGL local, cache de descrições e preset baixo; futuro LOD/batching | 0.3.8 parcial; FPS a medir |
| ADR-008 | Progresso além do combate | Academia, logística, resgate, oficina, tripulação, exploração e missões | Roadmap; apenas contadores iniciais nesta versão |

## Como manter a evidência

Cada nova versão deve guardar o ZIP, relatório de testes, changelog, fontes bibliográficas e SHA-256. No GitHub, registrar commits de código e documentação com descrição verificável. Revisar a diferença entre versões e criar tags sem reescrever o histórico. Isso ajuda a demonstrar evolução independente, mas não é garantia jurídica de originalidade.

## ADR-009 — Convés multipropósito e dois helicópteros (0.3.9)

As 39 capturas do vídeo público do NAM Atlântico serviram como referência de categorias visuais. Foram criadas geometrias fictícias próprias H-12 Brisa e H-42 Horizonte, sem reprodução de plantas, modelos, marcas ou medidas reais. `src/helicopter-model.js`, `src/helicopter-render.js`, `src/model-details.js` e `labs/helicopters.html` documentam a implementação. As capturas não são redistribuídas. O hangar e a plataforma móveis são futuros.


## 0.5.0 — Academia e Studio

- Decisão: sessões de treinamento medidas pela física compartilhada, sem replicar interface ou regras de progressão de terceiros. Evidência: `src/academy-core.js`, `academy.html`, `tests/academy.test.js`.
- Decisão: renderizador naval comum para jogo e estúdio. Evidência: `src/ship-render.js`, `src/studio.js`.
- Decisão: laboratório de gestão de oficina/elevador como jogo independente, além do combate. Evidência: `src/deck-logistics.js`.
- Decisão: parâmetros declarativos JSON normalizados, sem execução de código do usuário. Evidência: `data/exercises/`, `src/academy-ui.js`.
- Limites: sem prova jurídica absoluta de originalidade, nenhuma validação gráfica nesta entrega.

## 0.6.0 — Naval Simulation World

Ver [matriz de arquitetura e originalidade](NEXTGEN-ARQUITETURA.md): amostra visual dos quatro ZIPs, decisões de malha, câmeras, estaleiro, elevador 3D e laboratórios independentes. Nenhuma imagem de referência foi incorporada ao pacote.
