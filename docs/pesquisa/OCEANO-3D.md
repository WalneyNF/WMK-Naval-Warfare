# Direção visual — oceano e modelos
## Evidência pública
World of Warships descreveu melhorias de iluminação da superfície, espuma dinâmica e esteiras, com diferenças entre presets gráficos. War Thunder descreve composição de espuma e partículas na água, transições entre objetos opacos e efeitos transparentes, além de melhorias de reflexos luminosos. Essas notícias não revelam integralmente o código dos motores.

## Proposta original
1. Superfície: substituir repetição regular por combinação de ondas em escalas e direções diferentes; atenuar detalhe distante, neblina de horizonte e iluminação dependente da vista.
2. Espuma: utilizar faixas suaves e transparentes, em vez dos quadrados rígidos atualmente visíveis; reutilizar buffers e partículas.
3. Esteiras: associar intensidade à velocidade visual da embarcação; suavizar a transição ao parar; evitar cintilação.
4. Ambiente: terreno irregular, materiais de rocha e neve, vegetação esparsa; reduzir objetos distantes.
5. Modelos: silhuetas distintas por classe, casco seccionado com curvas, detalhes de convés, mastros e materiais. Separar geometria estática e componentes animados.
6. Presets: resolução interna, densidade de malha, quantidade de efeitos e distância de detalhes. Exibir diagnóstico WebGL e frame time.
7. Ocean Lab: parâmetros de cor, ondas, vento visual, espuma, brilho, horário e neblina, importação/exportação JSON.
8. Ship Lab: visualização orbital, montagem modular, inspeção de geometria, exportação de configurações e comparação de silhuetas.

## Critérios
Sem padrão quadriculado evidente, sem lacunas de malha próximas à câmera, sem espuma em blocos sólidos, sem cintilação forte em movimento; comparar capturas da mesma cena nos três presets. Meta inicial de 30 FPS em 720p na GT 710 é objetivo a medir, não desempenho comprovado.

## Fontes
- [WOWS Graphics Update Review](https://worldofwarships.com/en/news/general-news/graphics-update-review/)
- [WOWS Developer Bulletin 0.10.10](https://worldofwarships.com/en/news/general-news/bulletin-01010/)
- [WOWS Developers Answer: Maps and Game Modes](https://worldofwarships.com/en/news/general-news/dev-qna-maps/)
- [WT Ninth Wave](https://warthunder.com/en/news/9957)
- [WT Eagle's Shadow](https://warthunder.com/en/news/10317-development-eagles-shadow-new-rendering-part-1-en)
