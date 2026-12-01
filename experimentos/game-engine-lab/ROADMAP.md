# WMK Game Engine Lab 0.4.0 — proposta e validação
**Walney Moreira Klein — walneyk@hotmail.com · MIT**

O laboratório cria uma ponte entre a produção de assets no Blender e o runtime JavaScript. O jogo não precisa de Blender instalado. A versão local 0.4.0 inclui Asset Factory 0.3.1, Cena, Blender Bridge, Geometria, Materiais/Nós, Física e Documentação. O pacote completo foi preparado para testes locais; nesta publicação estão a descrição e o roadmap, não a distribuição executável.

## Arquitetura
JavaScript → receita JSON validada → servidor Python local → Blender headless/bpy → GLB, .blend e PNG opcional → visor JavaScript. Blender gera assets; a lógica e a física do jogo são responsabilidades separadas. O GLB transporta conteúdo visual; propriedades de física e comportamentos devem ficar em JSON complementar. Não aceitar scripts arbitrários pela API.

## Laboratórios
Queda livre: v=sqrt(2gh), altura de rebote ideal e²h.
Plano inclinado: a=g(sen(theta)-mu cos(theta)), repouso simplificado.
Mola: F=-kx-cv.
Flutuabilidade vertical: F=mg-rho*g*V-cv, eixo positivo para baixo.
Passo fixo 1/120s, integração semi-implícita, CSV e telemetria. São modelos didáticos 1D, não solver 3D. 

## Roadmap
| Etapa | Meta |
|---|---|
| 0.4.0 | Ponte, GLB, áreas de trabalho e quatro experimentos |
| 0.4.1 | Cena compartilhada, seleção cruzada e persistência |
| 0.5 | Rapier/WASM, corpos rígidos, colisores e juntas |
| 0.6 | Geometry SDK com backends JavaScript e Blender |
| 0.7 | Material/Texture SDK, UV, baking e iluminação |
| 0.8 | Animação, lógica e eventos |
| 0.9 | Agentes IA com receitas validadas |
| 1.0 | SDK público e integração ao Naval Warfare |

## Validação
42 testes automatizados no pacote local: 20 novos (11 JS, 9 Python, incluindo HTTP com executável simulado), mais 22 do Asset Factory. O Blender real e a interface WebGL precisam de validação no Windows; Chromium bloqueado neste ambiente. O visor Cena é estático e não aplica texturas do GLB. Materiais e Geometria são editores independentes; transferência via GLB. Não foi alterado o ZIP da release do jogo.

## Referências
- [Blender API](https://docs.blender.org/api/current/)
- [glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- [Rapier](https://rapier.rs/docs/user_guides/javascript/rigid_bodies/)
- [Pesquisa anterior](../material-studio/README.md)
