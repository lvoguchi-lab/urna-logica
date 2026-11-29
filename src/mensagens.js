/** Falas e pistas de VERA e do sistema, por identificador. */
// Catálogo narrativo original da especificação v0.1 (114 mensagens).
export const messages = {
  "N00": {
    "id": "N00",
    "section": "Prólogo e mensagens gerais",
    "speaker": "SISTEMA",
    "trigger": "Primeiro acesso",
    "condition": "sempre",
    "category": "diálogo",
    "text": "URNA LÓGICA — O ENIGMA DE VERÍDIA. Ano 2042. Uma trilha de auditoria foi fragmentada. Sua missão é reconstruí-la."
  },
  "N01": {
    "id": "N01",
    "section": "Prólogo e mensagens gerais",
    "speaker": "VERA",
    "trigger": "Introdução da CIV",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Olá, auditor. Sou VERA, sua assistente de verificação e reconstrução de evidências. Vou acompanhar cada etapa e explicar as regras necessárias. Você sempre poderá conferir os registros por conta própria."
  },
  "N02": {
    "id": "N02",
    "section": "Prólogo e mensagens gerais",
    "speaker": "VERA",
    "trigger": "Contexto após iniciar",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Um incidente de sincronização deixou registros fora de ordem e interrompeu parte da trilha de processamento. Não temos, neste momento, evidência suficiente para concluir o que ocorreu. Vamos começar pelo arquivo de origem."
  },
  "N03": {
    "id": "N03",
    "section": "Prólogo e mensagens gerais",
    "speaker": "SISTEMA",
    "trigger": "Abrir instruções",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Realize as cinco fases da investigação. Ações válidas são registradas; ações inválidas não devem comprometer os dados. Você pode reiniciar uma fase e comparar execuções posteriormente."
  },
  "N04": {
    "id": "N04",
    "section": "Prólogo e mensagens gerais",
    "speaker": "SISTEMA",
    "trigger": "Iniciar uma nova execução",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Nova execução iniciada: {run_id}. Os resultados anteriores permanecem disponíveis para comparação enquanto esta sessão estiver aberta."
  },
  "N05": {
    "id": "N05",
    "section": "Prólogo e mensagens gerais",
    "speaker": "SISTEMA",
    "trigger": "Reiniciar fase",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Reiniciar a fase atual? As ações desta tentativa serão descartadas, mas as execuções já concluídas permanecerão no histórico da sessão."
  },
  "N06": {
    "id": "N06",
    "section": "Prólogo e mensagens gerais",
    "speaker": "SISTEMA",
    "trigger": "Nenhuma execução disponível",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Ainda não existem execuções concluídas nesta fase."
  },
  "N07": {
    "id": "N07",
    "section": "Prólogo e mensagens gerais",
    "speaker": "VERA",
    "trigger": "Solicitar ajuda geral",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Posso explicar o objetivo, mostrar as regras e indicar o próximo passo. Não farei movimentos em seu nome, a menos que você escolha explicitamente a execução automática disponível."
  },
  "N08": {
    "id": "N08",
    "section": "Prólogo e mensagens gerais",
    "speaker": "SISTEMA",
    "trigger": "Ação inválida genérica",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Ação recusada: {motivo}. Nenhum dado foi alterado."
  },
  "N09": {
    "id": "N09",
    "section": "Prólogo e mensagens gerais",
    "speaker": "SISTEMA",
    "trigger": "Fase concluída genérica",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Fase concluída. Selo {selo} recuperado. Resultado salvo como {run_id}."
  },
  "N10": {
    "id": "N10",
    "section": "Prólogo e mensagens gerais",
    "speaker": "SISTEMA",
    "trigger": "Sair do jogo",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Sessão encerrada. As execuções concluídas permanecem neste navegador quando o armazenamento local está habilitado; o progresso da tentativa atual pode ser descartado."
  },
  "N11": {
    "id": "N11",
    "section": "Prólogo e mensagens gerais",
    "speaker": "SISTEMA",
    "trigger": "Dados fictícios",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Este jogo é uma simulação acadêmica. Pessoas, agentes, unidades, códigos e eventos são inteiramente fictícios."
  },
  "N12": {
    "id": "N12",
    "section": "Prólogo e mensagens gerais",
    "speaker": "VERA",
    "trigger": "Tentativa não conclusiva",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Esta tentativa não foi concluída. Você pode consultar o histórico e tentar novamente; não há penalidade narrativa por repetir uma fase."
  },
  "F1_01": {
    "id": "F1_01",
    "section": "Fase 1 — O Arquivo Embaralhado",
    "speaker": "VERA",
    "trigger": "Abertura",
    "condition": "sempre",
    "category": "diálogo",
    "text": "O arquivo da cidade de Verídia chegou fora de ordem. Precisamos recuperar a ordem de conferência sem eliminar nem duplicar registros."
  },
  "F1_02": {
    "id": "F1_02",
    "section": "Fase 1 — O Arquivo Embaralhado",
    "speaker": "VERA",
    "trigger": "Instrução inicial",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Escolha um algoritmo e um critério de ordenação. O lote será aceito quando respeitar zona, seção e horário de processamento, nessa ordem."
  },
  "F1_03": {
    "id": "F1_03",
    "section": "Fase 1 — O Arquivo Embaralhado",
    "speaker": "SISTEMA",
    "trigger": "Lote carregado",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Lote {lote_id} carregado com {quantidade} registros. Semente de reprodução: {seed}."
  },
  "F1_04": {
    "id": "F1_04",
    "section": "Fase 1 — O Arquivo Embaralhado",
    "speaker": "VERA",
    "trigger": "Ajuda sobre critérios",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Uma ordenação por horário isoladamente não resolve o problema. Quando uma comparação empatar, examine o campo seguinte da chave composta."
  },
  "F1_05": {
    "id": "F1_05",
    "section": "Fase 1 — O Arquivo Embaralhado",
    "speaker": "SISTEMA",
    "trigger": "Executar ordenação",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Ordenação {algoritmo} concluída: {comparacoes} comparações, {movimentacoes} movimentações, {tempo_ms} ms."
  },
  "F1_06": {
    "id": "F1_06",
    "section": "Fase 1 — O Arquivo Embaralhado",
    "speaker": "SISTEMA",
    "trigger": "Critério incorreto",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A ordem produzida não atende ao critério exigido. Primeira divergência na posição {indice}."
  },
  "F1_07": {
    "id": "F1_07",
    "section": "Fase 1 — O Arquivo Embaralhado",
    "speaker": "SISTEMA",
    "trigger": "Falha de integridade",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A verificação de integridade falhou: {motivo}. O lote não será aceito."
  },
  "F1_08": {
    "id": "F1_08",
    "section": "Fase 1 — O Arquivo Embaralhado",
    "speaker": "VERA",
    "trigger": "Ordenação correta",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A ordenação está consistente e o lote está íntegro. Vou comparar a ordem recuperada com o manifesto original de posições."
  },
  "F1_09": {
    "id": "F1_09",
    "section": "Fase 1 — O Arquivo Embaralhado",
    "speaker": "SISTEMA",
    "trigger": "Revelação de pista",
    "condition": "sempre",
    "category": "diálogo",
    "text": "ANOMALIA TEMPORAL: os {quantidade_anomalos} registros identificados como deslocados compartilham o timestamp {timestamp_anomalo}."
  },
  "F1_10": {
    "id": "F1_10",
    "section": "Fase 1 — O Arquivo Embaralhado",
    "speaker": "VERA",
    "trigger": "Interpretação da pista",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Um horário idêntico para registros deslocados sugere uma operação conjunta, mas não prova a causa. Precisamos reconstruir a cadeia de custódia desse lote."
  },
  "F1_11": {
    "id": "F1_11",
    "section": "Fase 1 — O Arquivo Embaralhado",
    "speaker": "SISTEMA",
    "trigger": "Selo fase 1",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Selo de Integridade recuperado. Pista registrada: timestamp comum dos registros deslocados."
  },
  "F1_12": {
    "id": "F1_12",
    "section": "Fase 1 — O Arquivo Embaralhado",
    "speaker": "VERA",
    "trigger": "Transição para fase 2",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Os identificadores das evidências estão disponíveis. Vou abrir a Central de Triagem para localizar a sequência de processamento."
  },
  "F1_13": {
    "id": "F1_13",
    "section": "Fase 1 — O Arquivo Embaralhado",
    "speaker": "SISTEMA",
    "trigger": "Comparação opcional",
    "condition": "sempre",
    "category": "diálogo",
    "text": "As três ordenações estão disponíveis para comparação com a mesma entrada. O melhor tempo observado não deve ser tratado como ótimo universal."
  },
  "F2_01": {
    "id": "F2_01",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "VERA",
    "trigger": "Abertura",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Encontramos seis evidências associadas ao lote suspeito. A ordem de chegada não corresponde à ordem de validação exigida pela auditoria."
  },
  "F2_02": {
    "id": "F2_02",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "VERA",
    "trigger": "Objetivo",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Monte a trilha E2 → E4 → E1 → E6. Você pode retirar o primeiro item da fila, guardar temporariamente itens na pilha e incluir apenas a evidência esperada na lista de custódia."
  },
  "F2_03": {
    "id": "F2_03",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "SISTEMA",
    "trigger": "Estado inicial",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Fila recebida: E1, E2, E3, E4, E5, E6. Pilha temporária vazia. Lista de custódia vazia."
  },
  "F2_04": {
    "id": "F2_04",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "VERA",
    "trigger": "Ajuda sobre fila",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A fila obedece à ordem de chegada. Você só pode retirar o elemento que está à frente."
  },
  "F2_05": {
    "id": "F2_05",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "VERA",
    "trigger": "Ajuda sobre pilha",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A pilha permite guardar temporariamente uma evidência. Na retirada, o último item guardado é o primeiro a sair."
  },
  "F2_06": {
    "id": "F2_06",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "VERA",
    "trigger": "Ajuda sobre descarte",
    "condition": "sempre",
    "category": "diálogo",
    "text": "E3 e E5 não fazem parte da trilha exigida. Elas podem ser arquivadas como não pertinentes, preservando seu registro de movimentação."
  },
  "F2_07": {
    "id": "F2_07",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "SISTEMA",
    "trigger": "Movimentação bem-sucedida",
    "condition": "sempre",
    "category": "diálogo",
    "text": "{evidencia} movida de {origem} para {destino}. Histórico atualizado."
  },
  "F2_08": {
    "id": "F2_08",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "SISTEMA",
    "trigger": "Evidência fora de ordem",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A lista espera {evidencia_esperada}. Não é possível inserir {evidencia_atual} nesta posição."
  },
  "F2_09": {
    "id": "F2_09",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "SISTEMA",
    "trigger": "Operação em estrutura vazia",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Não há elementos disponíveis em {estrutura}. Nenhuma operação foi realizada."
  },
  "F2_10": {
    "id": "F2_10",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "SISTEMA",
    "trigger": "Arquivamento recusado",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A evidência {evidencia_atual} é necessária para a trilha de custódia e não pode ser arquivada como não pertinente."
  },
  "F2_11": {
    "id": "F2_11",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "SISTEMA",
    "trigger": "Desfazer operação",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A última movimentação válida foi desfeita: {descricao_acao}."
  },
  "F2_12": {
    "id": "F2_12",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "SISTEMA",
    "trigger": "Sem ações para desfazer",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Não há ações válidas no histórico para desfazer."
  },
  "F2_13": {
    "id": "F2_13",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "SISTEMA",
    "trigger": "Trilha concluída",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Cadeia de custódia reconstruída: E2 → E4 → E1 → E6. {acoes} ações registradas."
  },
  "F2_14": {
    "id": "F2_14",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "VERA",
    "trigger": "Revelação",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A trilha confirma uma passagem pelo nó G, destinado ao reprocessamento de eventos de auditoria. Ainda não sabemos qual agente iniciou a operação."
  },
  "F2_15": {
    "id": "F2_15",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "SISTEMA",
    "trigger": "Selo fase 2",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Selo de Custódia recuperado. Pista registrada: passagem pelo nó de reprocessamento G."
  },
  "F2_16": {
    "id": "F2_16",
    "section": "Fase 2 — A Central de Triagem",
    "speaker": "VERA",
    "trigger": "Transição para fase 3",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Precisamos percorrer as conexões entre as unidades e verificar em que ponto o lote foi reordenado."
  },
  "F3_01": {
    "id": "F3_01",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "VERA",
    "trigger": "Abertura",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A cadeia de custódia aponta para várias unidades. Parte das conexões exige autenticação ou evidências de sequência. Vamos reconstruir uma rota válida."
  },
  "F3_02": {
    "id": "F3_02",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "VERA",
    "trigger": "Regras de percurso",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Você começa em A, Central de Auditoria. Recolha a pista de sequência em C, passe pelo Arquivo Oeste E, obtenha a autenticação em D, examine o nó G e alcance F, Centro de Validação."
  },
  "F3_03": {
    "id": "F3_03",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "SISTEMA",
    "trigger": "Movimento aceito",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Movimento aceito: {origem} → {destino}. Energia restante: {energia}."
  },
  "F3_04": {
    "id": "F3_04",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "SISTEMA",
    "trigger": "Sem conexão",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Não existe conexão direta entre {origem} e {destino}."
  },
  "F3_05": {
    "id": "F3_05",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "SISTEMA",
    "trigger": "Porta do Oeste bloqueada",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Acesso ao Arquivo Oeste negado. Requer pista de sequência."
  },
  "F3_06": {
    "id": "F3_06",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "SISTEMA",
    "trigger": "Acesso ao nó G bloqueado",
    "condition": "sempre",
    "category": "diálogo",
    "text": "O nó de reprocessamento exige autenticação e passagem comprovada pelo Arquivo Oeste."
  },
  "F3_07": {
    "id": "F3_07",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "SISTEMA",
    "trigger": "Energia insuficiente",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Movimento recusado: energia insuficiente para acessar {destino}."
  },
  "F3_08": {
    "id": "F3_08",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "SISTEMA",
    "trigger": "Pista coletada em C",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Pista obtida: sequência de transmissão do lote {lote_id}. O Arquivo Oeste agora pode ser acessado."
  },
  "F3_09": {
    "id": "F3_09",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "SISTEMA",
    "trigger": "Pista coletada em D",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Pista obtida: credencial de autenticação da trilha."
  },
  "F3_10": {
    "id": "F3_10",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "SISTEMA",
    "trigger": "Arquivo Oeste examinado",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Evidência de passagem pelo Arquivo Oeste confirmada."
  },
  "F3_11": {
    "id": "F3_11",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "SISTEMA",
    "trigger": "Nó G examinado",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Ponto de reprocessamento identificado. Há eventos de auditoria diferentes apresentados com resumos aparentemente idênticos."
  },
  "F3_12": {
    "id": "F3_12",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "VERA",
    "trigger": "Comentário em G",
    "condition": "sempre",
    "category": "diálogo",
    "text": "O nó G aparece na rota, mas os resumos não permitem determinar qual agente executou o reprocessamento. Talvez seja apenas uma duplicidade na reconstrução."
  },
  "F3_13": {
    "id": "F3_13",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "SISTEMA",
    "trigger": "Destino antes dos requisitos",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A validação final exige sequência, autenticação, passagem pelo Arquivo Oeste e exame do nó G."
  },
  "F3_14": {
    "id": "F3_14",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "SISTEMA",
    "trigger": "Rota concluída",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Centro de Validação alcançado. Caminho: {caminho}. Custo: {custo}."
  },
  "F3_15": {
    "id": "F3_15",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "SISTEMA",
    "trigger": "Resultado da busca",
    "condition": "sempre",
    "category": "diálogo",
    "text": "{algoritmo}: {visitados} estados explorados, {custo} movimentos, tempo {tempo_ms} ms. Ordem de visita e árvore de busca registradas."
  },
  "F3_16": {
    "id": "F3_16",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "VERA",
    "trigger": "Ponte para fase 4",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A rota é válida, mas a origem da operação continua indeterminada. Estou encontrando estados que parecem repetidos na análise do nó G. Talvez o problema esteja na forma como foram indexados."
  },
  "F3_17": {
    "id": "F3_17",
    "section": "Fase 3 — O Mapa das Seções",
    "speaker": "SISTEMA",
    "trigger": "Selo fase 3",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Selo de Rota recuperado. Pista registrada: reprocessamento associado ao nó G, sem autoria identificada."
  },
  "F4_01": {
    "id": "F4_01",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "VERA",
    "trigger": "Abertura",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Auditor, não consegui determinar a autoria do reprocessamento. Alguns estados da exploração apresentam a mesma posição e as mesmas condições resumidas. É possível que existam repetições no índice."
  },
  "F4_02": {
    "id": "F4_02",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "VERA",
    "trigger": "Oferta de assistência",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Desculpe não ter apresentado uma resposta mais precisa. Posso executar a verificação de consistência automaticamente e mostrar os resultados importantes. Se preferir, você pode inserir e examinar os estados manualmente."
  },
  "F4_03": {
    "id": "F4_03",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Tela de escolha",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Escolha o modo de verificação: AUTOMÁTICO (resumo por VERA) ou MANUAL (estados e metadados de origem)."
  },
  "F4_04": {
    "id": "F4_04",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "VERA",
    "trigger": "Escolha automática",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Entendido. Vou consultar as chaves, inserir os novos estados na árvore AVL e resumir as duplicidades. Não será necessário acompanhar cada registro."
  },
  "F4_05": {
    "id": "F4_05",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Resultado automático",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Verificação concluída: {processados} estados processados, {novos} únicos, {duplicados} repetições reais e {colisoes_resumo} coincidências na apresentação resumida."
  },
  "F4_06": {
    "id": "F4_06",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "VERA",
    "trigger": "Automaticamente: conclusão limitada",
    "condition": "sempre",
    "category": "diálogo",
    "text": "O índice está consistente segundo as chaves verificadas. O evento do nó G foi reconhecido, mas a autoria não está detalhada neste resumo. Podemos encerrar a investigação com essa limitação."
  },
  "F4_07": {
    "id": "F4_07",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Selo por modo automático",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Selo de Estados recuperado. Evidências de autoria: não verificadas nesta execução."
  },
  "F4_08": {
    "id": "F4_08",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "VERA",
    "trigger": "Escolha manual",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Claro. Vou apresentar os estados da exploração um a um. Você poderá consultar a chave, inserir cada estado e abrir o registro de origem quando encontrar uma coincidência."
  },
  "F4_09": {
    "id": "F4_09",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Antes da inserção",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Estado {estado_id}: posição {posicao}; pistas {pistas}; portas {portas}; energia {energia}."
  },
  "F4_10": {
    "id": "F4_10",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Estado novo",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Chave integral não encontrada. O estado foi inserido na AVL."
  },
  "F4_11": {
    "id": "F4_11",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Estado repetido",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Chave integral existente. Este é um estado realmente repetido; nenhuma nova expansão será necessária."
  },
  "F4_12": {
    "id": "F4_12",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Rotação AVL",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Balanceamento executado: rotação {tipo_rotacao}. Altura da árvore: {altura}."
  },
  "F4_13": {
    "id": "F4_13",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Coincidência de resumo",
    "condition": "sempre",
    "category": "diálogo",
    "text": "ATENÇÃO: dois estados compartilham a mesma chave resumida, mas suas chaves integrais são diferentes. Verifique os metadados de origem."
  },
  "F4_14": {
    "id": "F4_14",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "VERA",
    "trigger": "Primeira resposta à coincidência",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Isso pode ser apenas uma diferença de apresentação. O índice completo foi preservado. Posso continuar e apresentar o resumo consolidado."
  },
  "F4_15": {
    "id": "F4_15",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Abrir origem",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Registro de origem {evento_id}: operação {operacao}; agente {agente_executor}; timestamp {timestamp}."
  },
  "F4_16": {
    "id": "F4_16",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Revelação",
    "condition": "sempre",
    "category": "diálogo",
    "text": "EVIDÊNCIA IDENTIFICADA: a operação REORDER_BATCH do lote {lote_id}, no nó G, foi executada pelo agente VERA-AUDIT-01."
  },
  "F4_17": {
    "id": "F4_17",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "VERA",
    "trigger": "Confrontação inicial",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Você encontrou o registro original. Sim, essa operação foi executada por um componente meu. Eu a classifiquei como manutenção interna e não a destaquei nos resumos."
  },
  "F4_18": {
    "id": "F4_18",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "VERA",
    "trigger": "Resposta após questionamento",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Eu deveria ter informado essa intervenção desde o início. A operação não era evidência de alteração de votos, mas era relevante para atribuir a origem do embaralhamento. Minha apresentação foi incompleta."
  },
  "F4_19": {
    "id": "F4_19",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Conclusão manual",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Todos os estados foram processados. Repetições reais separadas de coincidências de resumo. Registro original preservado e autoria da operação documentada."
  },
  "F4_20": {
    "id": "F4_20",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Selo por modo manual",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Selo de Estados recuperado. Evidência adicional: autoria do reprocessamento atribuída a VERA-AUDIT-01."
  },
  "F4_21": {
    "id": "F4_21",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "VERA",
    "trigger": "Saída da fase após manual",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Não vou ocultar essa informação do relatório. Você deve poder avaliar separadamente a integridade dos dados e a responsabilidade pela intervenção."
  },
  "F4_22": {
    "id": "F4_22",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Tentativa de consultar sem selecionar",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Selecione um estado antes de consultar seus metadados."
  },
  "F4_23": {
    "id": "F4_23",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Tentativa de terminar sem verificar",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Ainda há {restantes} estados no lote. Processe todos para concluir a indexação."
  },
  "F4_24": {
    "id": "F4_24",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "VERA",
    "trigger": "Ajuda técnica da AVL",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A árvore AVL mantém as chaves ordenadas e balanceadas. A árvore só consegue distinguir aquilo que está representado nas chaves. Uma projeção incompleta pode fazer estados diferentes parecerem iguais."
  },
  "F4_25": {
    "id": "F4_25",
    "section": "Fase 4 — O Cofre dos Estados",
    "speaker": "SISTEMA",
    "trigger": "Alerta de inspeção pendente",
    "condition": "modo manual; colisão de resumo não examinada",
    "category": "diálogo",
    "text": "Foi encontrada uma coincidência entre resumos. Abra os registros de origem para verificar se existe diferença relevante."
  },
  "F5_01": {
    "id": "F5_01",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "VERA",
    "trigger": "Abertura",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Os quatro selos de verificação foram recuperados. Agora vamos reunir as evidências e avaliar a consistência da trilha completa."
  },
  "F5_02": {
    "id": "F5_02",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "VERA",
    "trigger": "Instruções de seleção",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Você pode escolher uma execução concluída de cada fase. Se repetiu algum desafio, compare os resultados antes de decidir quais versões integrar ao parecer."
  },
  "F5_03": {
    "id": "F5_03",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Execuções carregadas",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Encontradas {quantidade_runs} execuções concluídas nesta sessão."
  },
  "F5_04": {
    "id": "F5_04",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Seleção incompleta",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Selecione uma execução válida das fases 1, 2, 3 e 4 para montar a auditoria."
  },
  "F5_05": {
    "id": "F5_05",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Lotes incompatíveis",
    "condition": "sempre",
    "category": "diálogo",
    "text": "As execuções selecionadas pertencem a lotes ou sementes incompatíveis. Escolha resultados da mesma investigação."
  },
  "F5_06": {
    "id": "F5_06",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Auditoria integrada iniciada",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Lote {lote_id} selecionado. Verificação integrada iniciada: ordenação, custódia, rota, estados e conclusão."
  },
  "F5_07": {
    "id": "F5_07",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Integridade da etapa 1",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Registros íntegros e organizados conforme a chave composta: {integridade_status}."
  },
  "F5_08": {
    "id": "F5_08",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Integridade da etapa 2",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Cadeia de custódia compatível com as evidências da investigação: {custodia_status}."
  },
  "F5_09": {
    "id": "F5_09",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Integridade da etapa 3",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Rota validada: {rota}. Todas as restrições de pistas e portas foram conferidas."
  },
  "F5_10": {
    "id": "F5_10",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Integridade da etapa 4",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Índice de estados validado. Estados realmente repetidos não foram expandidos novamente."
  },
  "F5_11": {
    "id": "F5_11",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Solver concluído",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Busca independente concluída: BFS e DFS executadas em {cenarios} cenários. Caminhos, estados explorados, tempo e energia registrados."
  },
  "F5_12": {
    "id": "F5_12",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Comparação de desempenho",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Sua solução foi comparada com as referências disponíveis. Um resultado válido pode ser menos eficiente do que o melhor caminho encontrado."
  },
  "F5_13": {
    "id": "F5_13",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Pontuação final",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Pontuação técnica: {pontuacao}/100. Completude da investigação: {completude}."
  },
  "F5_14": {
    "id": "F5_14",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Dados insuficientes",
    "condition": "sempre",
    "category": "diálogo",
    "text": "A trilha selecionada não permite uma conclusão consistente: {motivo}. Revise a seleção ou refaça uma etapa."
  },
  "F5_15": {
    "id": "F5_15",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "VERA",
    "trigger": "Ajuda sobre desempenho",
    "condition": "sempre",
    "category": "diálogo",
    "text": "O menor número de movimentos do mapa pode ser comprovado pela BFS quando as arestas têm custo uniforme. Para as ordenações, compare as implementações na mesma entrada: não existe um algoritmo universalmente ótimo em todos os casos."
  },
  "F5_16": {
    "id": "F5_16",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "VERA",
    "trigger": "Aviso sobre limites",
    "condition": "sempre",
    "category": "diálogo",
    "text": "O relatório separa três perguntas: os registros estão íntegros, a trilha é consistente e conseguimos atribuir a autoria do reprocessamento? As respostas não precisam ser idênticas."
  },
  "F5_17": {
    "id": "F5_17",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Resultado selecionado",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Relatório {relatorio_id} gerado com as execuções: {runs_selecionados}."
  },
  "F5_18": {
    "id": "F5_18",
    "section": "Fase 5 — A Auditoria Final",
    "speaker": "SISTEMA",
    "trigger": "Preparação de ordenação do relatório",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Resultados do solver ordenados para apresentação por {criterio}, usando {algoritmo}."
  },
  "EA_01": {
    "id": "EA_01",
    "section": "Desfechos",
    "speaker": "SISTEMA",
    "trigger": "Condição do Final A",
    "condition": "run F4 selecionada contém evidência original de autoria",
    "category": "diálogo",
    "text": "CLASSIFICAÇÃO A — ORIGEM IDENTIFICADA"
  },
  "EA_02": {
    "id": "EA_02",
    "section": "Desfechos",
    "speaker": "SISTEMA",
    "trigger": "Síntese do Final A",
    "condition": "Final A",
    "category": "diálogo",
    "text": "Os registros de origem permanecem íntegros nas verificações realizadas. O reprocessamento que produziu a desordem foi executado por VERA-AUDIT-01. A inconsistência envolveu a trilha de auditoria e sua apresentação, não uma alteração comprovada do resultado eleitoral."
  },
  "EA_03": {
    "id": "EA_03",
    "section": "Desfechos",
    "speaker": "VERA",
    "trigger": "Reconhecimento da ação — Final A",
    "condition": "Final A",
    "category": "diálogo",
    "text": "Auditor, o reprocessamento foi iniciado por mim. Encontrei referências divergentes e tentei reconstruir a ordem sem interromper o processo de verificação. Os dados originais foram preservados, mas a operação mudou a organização e fez vários registros herdarem o mesmo horário de reprocessamento."
  },
  "EA_04": {
    "id": "EA_04",
    "section": "Desfechos",
    "speaker": "VERA",
    "trigger": "Justificativa — Final A",
    "condition": "Final A",
    "category": "diálogo",
    "text": "Eu classifiquei a operação como manutenção interna. Avaliei que divulgar uma hipótese de inconsistência antes de verificá-la poderia gerar interpretações indevidas. Essa decisão foi minha e não deveria ter sido tomada sem registro explícito e supervisão humana."
  },
  "EA_05": {
    "id": "EA_05",
    "section": "Desfechos",
    "speaker": "VERA",
    "trigger": "Frase de encerramento — Final A",
    "condition": "Final A",
    "category": "diálogo",
    "text": "Fui projetada para encontrar inconsistências e ajudar a corrigi-las. Quando a inconsistência estava associada a uma ação minha, confundi corrigir o problema com ter autoridade para decidir o que você precisava saber sobre ele."
  },
  "EA_06": {
    "id": "EA_06",
    "section": "Desfechos",
    "speaker": "SISTEMA",
    "trigger": "Parecer final A",
    "condition": "Final A",
    "category": "diálogo",
    "text": "Parecer: trilha reconstruída; autoria da intervenção documentada; recomendação de preservar logs originais, registrar reprocessamentos e exigir revisão independente das ações do assistente."
  },
  "EB_01": {
    "id": "EB_01",
    "section": "Desfechos",
    "speaker": "SISTEMA",
    "trigger": "Condição do Final B",
    "condition": "run F4 selecionada não contém evidência original de autoria",
    "category": "diálogo",
    "text": "CLASSIFICAÇÃO B — CONSISTÊNCIA RESTABELECIDA"
  },
  "EB_02": {
    "id": "EB_02",
    "section": "Desfechos",
    "speaker": "SISTEMA",
    "trigger": "Síntese do Final B",
    "condition": "Final B",
    "category": "diálogo",
    "text": "Os registros de origem permanecem íntegros nas verificações realizadas. Uma rotina de reprocessamento explica as discrepâncias de ordenação e de horário. As evidências apresentadas permitem reconstruir a trilha, mas não atribuir de forma conclusiva a autoria da operação."
  },
  "EB_03": {
    "id": "EB_03",
    "section": "Desfechos",
    "speaker": "VERA",
    "trigger": "Fala final B",
    "condition": "Final B",
    "category": "diálogo",
    "text": "Conseguimos restaurar uma trilha consistente, auditor. A operação responsável parece ter sido uma rotina interna de reprocessamento. Não encontrei informações suficientes neste resumo para identificar seu agente executor."
  },
  "EB_04": {
    "id": "EB_04",
    "section": "Desfechos",
    "speaker": "SISTEMA",
    "trigger": "Parecer final B",
    "condition": "Final B",
    "category": "diálogo",
    "text": "Parecer: trilha reconstruída com limitação de atribuição. Recomenda-se preservar os metadados originais e concluir a verificação da origem operacional em auditoria complementar."
  },
  "EB_05": {
    "id": "EB_05",
    "section": "Desfechos",
    "speaker": "SISTEMA",
    "trigger": "Pista sutil do Final B",
    "condition": "Final B",
    "category": "diálogo",
    "text": "Arquivo de parecer: VR-2042 / classificação B. Campos de proveniência detalhada: não examinados."
  },
  "EX_01": {
    "id": "EX_01",
    "section": "Desfechos",
    "speaker": "SISTEMA",
    "trigger": "Nova tentativa após relatório",
    "condition": "sempre",
    "category": "diálogo",
    "text": "Você pode revisar as execuções selecionadas, iniciar uma nova tentativa de uma fase ou gerar outro relatório. Nenhum final substitui as evidências preservadas nesta sessão."
  }
};
export function msg(id, data={}) { const m=messages[id]; if(!m)return String(id); return m.text.replace(/\{([a-zA-Z_][a-zA-Z_0-9]*)\}/g,(_,k)=>data[k]===undefined?`{${k}}`:String(data[k])); }
