# Blender — Shader Editor
Documentação: Blender 3.6 e versões atuais. Alguns nomes de sockets mudam.

## Criar material
Abra uma cena de teste, adicione uma esfera UV, Shade Smooth. Em Shading > Shader Editor, New. Conecte Principled BSDF a Material Output / Surface. Alterne Material Preview e Rendered.

## Metal escovado
Texture Coordinate (Generated) -> Mapping -> Wave Texture (Bands) -> Bump / Height -> Principled / Normal. Defina Metallic=1, Roughness=0.32, Base Color cinza. Controle frequência no Wave e Strength/Distance no Bump. Para exportar relevo procedural como glTF, faça bake para normal map tangente e ligue Image Texture (Non-Color) -> Normal Map -> Principled Normal.

## Pintura desgastada
Noise Texture / Fac -> ColorRamp (escuro/claro) -> Mix Color (pintura e metal). A mesma máscara pode controlar roughness e metallic com valores apropriados. Bump usa mapa de altura separado. Não ligue uma cor arbitrária ao Normal.

## Vidro
Principled: Metallic=0, Roughness=0.08, IOR=1.45, Transmission (3.6) ou Transmission Weight (4.x+)=1. Em Eevee, configure a transparência/refração conforme a versão. Cycles permite avaliar transmissão com iluminação apropriada. Modele aberturas e molduras na cabine. Alpha não substitui transmissão.

## Aplicar por peça
Selecione objeto -> Material Properties -> New ou escolha material. Para faces da mesma malha, adicione material slots, Edit Mode, selecione faces e Assign. Crie uma cópia independente do datablock quando não desejar alterar todas as peças que compartilham material.

## Importar WMK
File > Import > glTF 2.0. Inspecione os materiais e UVs. Para imagens externas: base color em sRGB, roughness/metallic/normal em Non-Color. Em mapa combinado separe G/B. Exportação glTF não preserva todo grafo procedural; use bake.
