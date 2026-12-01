# Roadmap — Game Engine Lab 1.0.0
A distribuição experimental consolida partes do plano anterior. Próximos marcos:
| Área | Disponível | Futuro |
|---|---|---|
| Cena | objetos, seleção, transformações, JSON | hierarquia editável e gizmos |
| Geometria | primitivas JS/bpy | Loft/Sweep editável, subdivisão, cabine |
| Materiais | PBR aproximado e grafos CPU | compilação shader, HDRI, refração |
| Texturas | PNG e repetição UV | unwrap, baking e AO |
| Física | contatos translacionais 3D | Rapier/solver angular, joints, CCD |
| Animação | keyframes | curvas, hierarquia e GLB animado |
| Lógica | rotação e auditoria | eventos, grafos, Code Studio |
| IA | auditoria determinística | agentes e provedores com receitas validadas |
| Runtime | GLB/JSON | integração Naval Warfare e benchmarks |

## Segurança e licenças
Ponte em 127.0.0.1, receitas JSON validadas, execução Blender sem shell; não expor à rede. Blender externo sob GPL, código próprio MIT. O jogo não precisa de Blender instalado para utilizar assets exportados.

## Referências
[Blender API](https://docs.blender.org/api/current/) · [glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) · [Rapier](https://rapier.rs/docs/user_guides/javascript/rigid_bodies/) · [Estudo Blender/Unreal](../material-studio/README.md).
