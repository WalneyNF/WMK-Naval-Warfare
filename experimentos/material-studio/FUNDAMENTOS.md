# Fundamentos de materiais
Geometria determina a forma, UV liga pontos da malha a coordenadas de textura, textura armazena dados, material descreve propriedades, shader calcula a resposta à iluminação.

| Mapa | Uso | Espaço de cor |
|---|---|---|
| Base Color | Cor sem sombras pintadas | sRGB em imagens comuns |
| Roughness | 0 polido, 1 fosco | Linear |
| Metallic | 0 dielétrico, 1 metal exposto | Linear |
| Height | Altura escalar | Linear |
| Normal | Orientação local codificada em RGB | Linear |
| AO | Oclusão aproximada | Linear |
| Emission | Cor e intensidade emissiva | Linear no cálculo |
| Alpha | Cobertura ou opacidade | Linear |

O glTF armazena roughness em G e metallic em B. R pode conter AO quando ligado à entrada de oclusão. O normal map glTF usa +Y; confira a convenção do destino. Na Unreal, normalmente é preciso inverter G de um normal map OpenGL/+Y.

## Operações
- Lerp(A,B,t) = A*(1-t)+B*t. Máscaras definem onde cada material aparece.
- Ranhuras: h(u,v)=0.5+0.5*sin(2*pi*f*v).
- Ruído: valores pseudoaleatórios interpolados; oitavas combinam frequências crescentes e amplitudes decrescentes.
- Normal a partir de altura: normalize((-k*dx,-k*dy,1)), codifique como 0.5*N+0.5. dx e dy são derivadas locais; calibre com a escala UV e resolução.
- Bump e normal map alteram iluminação, não a silhueta. Displacement altera a geometria. Parallax altera a amostragem UV.
- Fresnel-Schlick: F=F0+(1-F0)*(1-cos(theta))^5. GGX, Fresnel e visibilidade são componentes usuais de modelos de microfacetas.
- Vidro: transmissão e IOR são diferentes de alpha. Uma cabine fechada impede a visão do interior mesmo que o vidro fique transparente.

## Exercícios
1. Esfera metálica: metallic=1, roughness 0.15, 0.45 e 0.85; mesma câmera e luz.
2. Placa com relevo: intensidade normal 0 e 0.25; compare a silhueta.
3. Pintura naval: dielectric metallic=0, metal exposto=1, máscara de desgaste controla a mistura.
4. Vidro: compare opacidade alfa e transmissão com IOR 1.45.
5. Exportar mapas PNG, aplicar ao GLB e comparar em três renderizadores.
