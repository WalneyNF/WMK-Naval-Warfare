# WMK Game Engine Lab 0.4.0 — Blender Bridge
**Walney Moreira Klein — walneyk@hotmail.com · MIT · 2026**

Laboratório independente do [WMK Naval Warfare](https://github.com/WalneyNF/WMK-Naval-Warfare). Ponte local entre JavaScript, Python e Blender, com ferramentas de geometria, materiais e física educacional. O jogo final não precisa de Blender: a produção exporta GLB e configurações JSON.

## Instalação (Windows)
1. Extraia o ZIP inteiro, em pasta nova. Tenha Python 3 no PATH; Blender é opcional. Não é necessário Node.js para executar.
2. Execute `INICIAR-LAB.bat` e abra http://127.0.0.1:8076/. A detecção busca Blender no PATH, na variável `WMK_BLENDER` e nas instalações usuais do Windows.
3. Se não localizar, encerre o servidor e execute `INICIAR-COM-BLENDER.bat`. Informe o caminho completo do executável, sem aspas, por exemplo `C:\Program Files\Blender Foundation\Blender 4.5\blender.exe` (ajuste à instalação real).
4. Na aba Blender Bridge, teste primeiro **Amostras com bevel**, sem render PNG. Depois teste H-42 e selecione o grupo de material. Clique **Gerar com Blender**. Use **Abrir resultado na Cena** quando o job concluir. O primeiro modelo deve ser pequeno; renderização CPU pode exceder o limite de 240 segundos.
5. Na aba Cena, importe GLB próprio ou abra H-42 demo; clique na hierarquia, isole uma peça, mude a cor de prévia, exporte JSON. Na aba Materiais / Nós, use o Asset Factory anterior (biblioteca independente; exporte GLB e importe na Cena). Geometria abre o comparador original. Física contém quatro testes com telemetria e CSV. Documentação abre o manual.

## Escopo
- Visor WebGL 1 de GLB estático com hierarquia transformada, cor base e normais. Não mostra texturas do GLB nem animações; use a aba Material Studio para prévia PBR aproximada. As edições de cor da Cena não modificam o GLB.
- Blender Bridge importa H-42 existente e edita um grupo de material; amostras são geradas por bpy com bevel real. Exporta GLB e .blend, PNG opcional. Não é reconstrução avançada do H-42, ainda não gera cockpit, UV novo, baking ou retopologia.
- Quatro experimentos numéricos em 1 grau de liberdade, não motor 3D de colisão. Sem integração física com o jogo. Rapier, animações, lógica visual e IA são fases futuras.
- Áreas Materiais e Geometria incorporam Asset Factory 0.3.1 sem alterações de motor; estados não são compartilhados automaticamente com a Cena. Intercâmbio por GLB/JSON.
- A ponte aceita apenas operações permitidas. Não expor a porta à rede; não executar Blender de origem desconhecida. A execução real do bpy ainda precisa ser validada no computador com Blender.

## Documentação
[Manual HTML](docs/MANUAL.html) · [Arquitetura](docs/ARQUITETURA.md) · [Física](docs/FISICA.md) · [Roadmap e referências](docs/ROADMAP.md) · [Testes](docs/TESTES.txt)

## Desenvolvedores
`npm test` (Node.js) e `python -m unittest discover -s tests -p "test_*.py"`. Teste HTTP usa um executável simulado para conferir orquestração, não Blender real. O Asset Factory possui testes próprios. `python bridge/server.py --port 8076 --no-browser` é alternativa aos BATs. Saídas em `output/<id>/` (não versionar). Licença MIT para código e assets próprios; Blender externo sob GPL, sem redistribuição do Blender. Sem dependências de CDN.

**Publicação GitHub:** esta pasta apresenta documentação; os arquivos executáveis e assets referenciados estão no pacote ZIP local, ainda não sincronizados.
