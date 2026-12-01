# WMK Game Engine Lab 1.0.0 — edição experimental
**Walney Moreira Klein — walneyk@hotmail.com · MIT · 2026**

Laboratório independente do Naval Warfare, para pesquisa de modelagem 3D, materiais, texturas, física, animação e comunicação JavaScript/Python/Blender. A numeração 1.0.0 identifica uma distribuição de testes, não um motor completo ou pronto para produção.

## Distribuição local
O ZIP 1.0.0 entregue para testes contém 133 arquivos, incluindo o Asset Factory 0.3.1. Extraia integralmente e execute INICIAR-LAB.bat. Acesse http://127.0.0.1:8086/. Python 3 no PATH. Blender opcional; se necessário, execute INICIAR-COM-BLENDER.bat e informe o executável. Não há dependência de CDN no runtime. O pacote executável ainda não está publicado integralmente nesta pasta; não confunda esta documentação com uma distribuição completa.

## As 12 áreas
Cena, Modelagem, Material da peça, Texturas/UV, Física 3D, Animação, Lógica/SDK, Blender Bridge, Materiais/Nós, Comparador, Física 1D e Documentação. As sete primeiras compartilham seleção e objetos. O editor de nós preservado troca dados com a Cena via JSON/GLB.

## Implementação
- GLB estático com UV0, mapas embutidos, PBR aproximado e transparência alfa; 68 peças H-42; transformações XYZ; seleção, duplicação, exclusão, isolamento e undo/redo.
- Primitivas cubo/esfera/cilindro/loft em JS; primitivas equivalentes e bevel de cubo via bpy.
- Materiais por peça, dez presets, importação de receitas, grafos e bibliotecas JSON; geração de mapas PNG, imagens base reduzidas a 128x128, repetição UV.
- Contatos 3D entre caixas AABB e esferas, gravidade, atrito, restituição, massas, corpos estáticos/dinâmicos e passo fixo de 120 Hz; sem dinâmica angular, joints, CCD ou Rapier.
- Keyframes de posição, rotação Euler e escala; interpolação linear. Lógica inicial de rotação e auditoria determinística, sem agentes IA conectados.
- Projeto WMK v2 guarda GLB original e estados; exportação GLB grava pose estática, não física/animação.
- Ponte HTTP local restrita a receitas permitidas, gera GLB/.blend/PNG opcional, sem execução arbitrária via navegador.

## Validação
65 testes aprovados no pacote local: 32 Node + 11 Python do Lab, 15 Node + 7 Python do Asset Factory. UI e Blender testados via simulação; Chromium bloqueou localhost e Blender real indisponível no ambiente de desenvolvimento. Validação gráfica e bpy reais pendentes no Windows. Não altera a Release 0.6.0 nem integra automaticamente os assets ao jogo.

[Roadmap](ROADMAP.md) · [Pesquisa de materiais](../material-studio/README.md)
