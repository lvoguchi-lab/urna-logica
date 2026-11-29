# Urna Lógica v1.2 — Comece aqui

**O que é:** jogo fictício de auditoria com cinco fases, modo manual, solver e dois finais.

**Acesso rápido:** abra `index.html` pelo GitHub Pages. Na tela inicial selecione **Comece aqui · inspeção docente**. Ali cada conteúdo pode ser executado independentemente sem precisar completar o jogo e sem modificar o histórico.

**Demonstração:** o menu **Resolver** executa BFS e DFS; o menu **Jogar** inicia as fases narrativas. A Fase 4 mostra AVL e permite baixar um relatório técnico de buscas, inserções, rotações e impressão da árvore conforme Aula 07, páginas 46–47. A Fase 5 consolida as execuções e mostra o Final A ou B.

**Documentação:** `docs/RELATORIO_TECNICO.pdf`, `docs/MATRIZ_INSPECAO.xlsx`, `docs/DECLARACAO_IA.pdf` e `docs/METRICAS_REFERENCIA.json`.

**Testes:** `npm test` (unitários), `npm run smoke` (fluxos de interface simulados), ou visite `tests/index.html` pelo servidor. **GitHub Pages:** configure publicação da branch main, pasta raiz.

**Executar localmente:** `python -m http.server 8000` e abra `http://localhost:8000`. Como os scripts são módulos ES, use servidor local em vez de abrir por `file://`.

**Arquivos principais:** `src/algoritmos.js` (disciplina), `src/regras.js` (regras), `src/interface.js` (HTML), `src/jogo.js` (fluxos), `src/dados.js` e `src/mensagens.js` (dados).

**Limitação:** VERA é personagem roteirizada; não há API de IA, servidor ou dados reais.
