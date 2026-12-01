# Unreal Engine — Material Editor (4.27 e 5.x)
Use projeto de teste. Content Browser > Material > M_WMK_Metal. Abra o editor. Material Domain: Surface; Blend Mode: Opaque; Shading Model: Default Lit.

## Metal escovado
Vector Parameter (Cor) -> Base Color; Scalar Parameter (Metallic=1) -> Metallic; Scalar Parameter (Roughness=0.32) -> Roughness. Importe normal PNG; configure como normal map, sem sRGB, verifique orientação G; Texture Sample -> Normal. TextureCoordinate -> Multiply (tiling) -> UVs do sample. Apply e Save. Crie Material Instance e ajuste os parâmetros sem alterar o material base.

## Pintura naval
Texture Sample de base color em sRGB -> Base Color. Textura máscara linear -> Lerp Alpha, A=pintura, B=metal exposto; use lerps separados para roughness e metallic. Normal independente. Ao usar mapa glTF combinado, G -> Roughness e B -> Metallic; R somente AO quando realmente houver dado.

## Vidro
Material separado, Blend Mode Translucent e configuração de iluminação/transmissão compatível com a versão. Roughness baixa, Metallic=0, Opacity ajustável, Refraction quando disponível no modo escolhido. Não use uma fuselagem fechada atrás do vidro. UE5 Substrate é outra arquitetura e não é compatível diretamente com UE4.27.

## Aplicação
Selecione o Static Mesh ou componente do helicóptero. Em Details / Materials, atribua uma instância a cada material slot. Para peças móveis, mantenha objetos ou componentes com pivôs independentes. Valide tangentes, escala, draw calls e custo do shader no Material Editor.

## Comparação
Fixar modelo, iluminação, câmera, exposição e resolução. Usar mapas idênticos, comparar cor, reflexo, relevo e transparência. Medir frame time em vez de apenas FPS. As receitas são manuais, não arquivos .uasset.
