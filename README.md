# Urna Lógica v1.3 — Comece aqui

**O que é:** jogo fictício de auditoria com cinco fases, modo manual, solver e dois finais.

**Acesso rápido:** abra `index.html` pelo GitHub Pages. Na tela inicial selecione **Comece aqui · inspeção docente**. Ali cada conteúdo pode ser executado independentemente sem precisar completar o jogo e sem modificar o histórico.

**Demonstração:** o menu **Resolver** executa BFS e DFS; o menu **Jogar** inicia as fases narrativas. A Fase 4 mostra AVL e permite baixar um relatório técnico de buscas, inserções, rotações e impressão da árvore conforme Aula 07, páginas 46–47. A Fase 5 consolida as execuções e mostra o Final A ou B.

**Documentação:** `docs/RELATORIO_TECNICO.pdf`, `docs/MATRIZ_INSPECAO.xlsx`, `docs/DECLARACAO_IA.pdf` e `docs/METRICAS_REFERENCIA.json`.

**Testes:** `npm test` (unitários), `npm run smoke` (fluxos de interface simulados), ou visite `tests/index.html` pelo servidor. **GitHub Pages:** configure publicação da branch main, pasta raiz.

**Executar localmente:** `python -m http.server 8000` e abra `http://localhost:8000`. Como os scripts são módulos ES, use servidor local em vez de abrir por `file://`.

**Arquivos principais:** `src/algoritmos.js` (disciplina), `src/regras.js` (regras), `src/interface.js` (HTML), `src/jogo.js` (fluxos), `src/dados.js` e `src/mensagens.js` (dados).

**Limitação:** VERA é personagem roteirizada; não há API de IA, servidor ou dados reais.

**Inspeção da custódia:** a demonstração docente agora resolve o desafio completo da Fase 2 com a BFS e executa as sete operações pelo `CustodyEngine` usado na partida manual. Exibe o estado de fila, pilha, lista ligada e arquivo após cada passo, valida a trilha E2 → E4 → E1 → E6 e não altera o histórico.

**Poda por dominância na DFS:** a busca compara estados com posição, pistas e portas iguais. Quando já existe um estado com energia maior ou igual, o novo estado não é expandido. Essa técnica reduz ciclos improdutivos, preservando os retornos que incluem pistas novas. O modo Resolver e o relatório final mostram a quantidade de estados dominados; a AVL continua verificando as chaves integrais.

**Suíte de testes:** `npm test` executa 53 testes, incluindo regressão da poda por dominância, e `npm run smoke` simula os fluxos A/B e o histórico.
