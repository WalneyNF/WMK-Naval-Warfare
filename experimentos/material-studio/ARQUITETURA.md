# Material Graph Studio — arquitetura original
O WMK 0.3.x usa grafo acíclico tipado, avaliação de mapas na CPU e shader WebGL para prévia. Blender usa uma árvore de nós de shading; Unreal transforma expressões do material em código de shader. Não são equivalentes.

## Próximas entregas
- 0.3.1: áreas de trabalho separadas, seleção de peça persistente ao alternar aba.
- 0.4: editor UV, importação de modelos, biblioteca e undo/redo.
- 0.5: iluminação ambiental, transmissão aproximada, verniz e emissivos.
- 0.6: máscaras e camadas de desgaste, AO e mapas de altura.
- 0.7: Material SDK, editor de código e validação de grafo.
- 0.8: agentes com saídas JSON validadas, sem execução arbitrária de código.
- 0.9: benchmark, atlas de texturas, LOD e integração com Naval Warfare.
- 1.0: workflow de assets com relatórios reproduzíveis.

## Separação por peça
IDs estáveis para cada geometria. Material compartilhado por padrão; duplicação explícita por peça. Exportação preserva objetos, slots e pivôs. Use materiais compartilhados para reduzir draw calls quando possível. Cabine deve ter aberturas e interior reais antes de simular vidro convincente.

## Validação
Grafo sem ciclos, tipos compatíveis, saída única, mapas com valores finitos, dimensões e espaços de cor corretos. Testar textura sem costura e UVs. Comparar preview, GLB, Blender e Unreal. Manter execução local e evitar enviar credenciais ou arquivos pessoais aos agentes.
