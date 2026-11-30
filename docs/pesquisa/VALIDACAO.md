# Plano de validação
## Automatizado
Verificar schema de navio, limites de estado, aceleração, pausa, orientação, recarga independente, quantidade de projéteis virtuais e atribuição de dano fictício, proteção de aliados, expiração de objetos e persistência. Teste de regressão: quatro torres do Atlantis prontas em uma vista lateral devem criar quatro entidades; cada entidade deve ter identidade da torre e dano configurado.

## Manual Windows
1. Executar INICIAR-SERVIDOR.bat, abrir o porto e escolher cada navio.
2. Abrir treino; verificar captura e liberação do mouse, A/D, W/S e pausa.
3. Alternar binóculo e confirmar os indicadores de cada torre; testar vista lateral e setores bloqueados sem confundir bloqueio com falha de animação.
4. Alternar artilharia/torpedos virtuais e conferir estados de recarga de cada equipamento; testar ausência de lançadores no Atlas.
5. Verificar identificação azul/vermelho, minimapa e nomes de patrulhas.
6. Retornar ao porto e repetir; verificar erros de console e desempenho.

## Relatório
Registrar versão, navegador, GPU, resolução, FPS, frame time, passos de reprodução, resultado esperado e observado, captura de tela. Uma aprovação de unidade não substitui teste gráfico de integração. Não alegar compatibilidade confirmada antes de teste real.
