/**
 * FLUXOS PRINCIPAIS — controladora da aplicação
 *
 * Recebe eventos dos botões, atualiza o estado do jogo, chama as regras
 * e solicita nova renderização à interface. Este é o ponto de entrada.
 */
import {createLot,validateRecordIds,LOT,SEED,readHistory,saveHistory,makeRun} from './dados.js';
import {Stack,Queue,LinkedList,AVLTree,printBinaryTree,runSort,compareBy,sameIds,isSorted} from './algoritmos.js';
import {CustodyEngine,custodyShortest,custodyInspectionTrace,routeStart,moveRoute,routeWon,solveRoute,IndexingEngine,makeIndexBatch,indexBatch,avlInspectionReport,phaseRuns,isUnlocked,bestRun,deleteRunAndDependents,validateSelection,auditStage,buildReport} from './regras.js';
import {msg,messages} from './mensagens.js';
import {shell} from './interface.js';

/**
 * Mantém o estado TEMPORÁRIO das cinco fases, histórico e tela atual.
 * Os métodos de ações chamam regras e depois a interface renderiza.
 */
class UrnaApp{
 constructor(){const stored=readHistory();this.runs=stored.runs;this.reports=stored.reports;this.screen='intro';this.inspect={results:{}};this.showMessages=false;this.messages=[];this.flash='';this.flashType='';this.f1=null;this.f2=null;this.f3=null;this.f4=null;this.f5=null;this.solver={algorithm:'bfs',mode:'base',result:null};this.el=document.getElementById('app');this.say('N01');this.el.addEventListener('click',event=>{const b=event.target.closest('[data-action]');if(!b||b.disabled)return;try{this.action(b.dataset)}catch(err){console.error(err);this.error(`Erro durante a operação: ${err.message}`)}this.render()});this.el.addEventListener('change',event=>{const sel=event.target.closest('[data-select]');if(!sel)return;this.select(sel.dataset,sel.value);this.render()});this.render()}
 say(id,values={}){const row=messages[id];this.messages.push({id,speaker:row?.speaker||'SISTEMA',text:msg(id,values)});if(this.messages.length>60)this.messages.shift()}
 ok(text){this.flash=text;this.flashType='success'}
 error(text){this.flash=text;this.flashType='error'}
 warn(text){this.flash=text;this.flashType='warn'}
 clearFlash(){this.flash='';this.flashType=''}
 render(){
  this.el.innerHTML=shell(this);
  // A conclusão da F5 e a navegação começam sempre no topo da nova tela.
  if(this.scrollToTop){window.scrollTo?.(0,0);this.scrollToTop=false}
 }
 persist(){if(!saveHistory(this.runs,this.reports))this.warn('O navegador não permitiu salvar o histórico local. A sessão atual continua normalmente.')}
 latest(phase){return phaseRuns(this.runs,phase).at(-1)||null}
 save(phase,values){const run=makeRun(phase,values);this.runs.push(run);this.persist();this.say('N09',{selo:['','Integridade','Custódia','Rota','Estados'][phase],run_id:run.run_id});return run}
 /** Prepara ou reinicia apenas uma fase; não apaga execuções concluídas. */
 init(phase,reset=false){
  const key=`f${phase}`;if(!reset&&this[key])return;
  if(phase===1)this.f1={lot:createLot(SEED),algorithm:'merge',criterion:'full',result:null,correct:false,comparison:null,error:null,done:false};
  if(phase===2)this.f2={engine:new CustodyEngine(),done:false};
  if(phase===3){const st=routeStart();this.f3={current:st,states:[{...st}],log:[],done:false,invalid:0}}
  if(phase===4)this.f4={mode:null,done:false,binaryReport:''};
  if(phase===5){const selections={};for(let i=1;i<=4;i++)selections[i]=this.latest(i)?.run_id||'';this.f5={selections,started:false,stages:[],selectedRuns:[],report:null};}
 }
 /** Navegação que respeita pré-requisitos de desbloqueio. */
 goto(dest){this.clearFlash();if(dest.startsWith('phase')){const num=Number(dest.at(-1));if(!isUnlocked(this.runs,num)){this.error('Conclua as fases anteriores para liberar esta etapa.');dest='menu'}else {this.init(num);const id=['','F1_01','F2_01','F3_01','F4_01','F5_01'][num];this.say(id)}}else if(dest==='intro')this.say('N10');else if(dest==='help')this.say('N03');this.screen=dest;this.scrollToTop=true}
 /** Alterações nos controles de seleção. */
 select(data,value){if(data.select==='f1-alg'){this.init(1);if(!this.f1.done){this.f1.algorithm=value;this.f1.result=null}}if(data.select==='f1-criterion'){this.init(1);if(!this.f1.done){this.f1.criterion=value;this.f1.result=null}}if(data.select==='solver-alg'){this.solver.algorithm=value;this.solver.result=null}if(data.select==='solver-map'){this.solver.mode=value;this.solver.result=null}if(data.select==='f5-run'){this.init(5);if(!this.f5.started)this.f5.selections[Number(data.phase)]=value}}
 /** Centraliza os eventos dos botões por data-action. */
 action(data){this.clearFlash();const act=data.action;
  if(act==='nav'){this.goto(data.target);return}
  if(act==='inspect-run'){this.runInspection(data.module);return}
  if(act==='inspect-all'){for(const kind of ['sort','structures','graph','avl','integration'])this.runInspection(kind);return}
  if(act==='download-avl'){this.downloadAVL();return}
  if(act==='hint'){const ids={phase1:'F1_04',phase2:'F2_04',phase3:'F3_02',phase4:'F4_24',phase5:'F5_16'};this.say(ids[this.screen]||'N07');return}
  if(act==='showMessages'){this.showMessages=!this.showMessages;return}
  if(act==='reset'){const phase=Number(this.screen.at(-1));this.init(phase,true);this.say('N05');this.ok('Fase reiniciada. Execuções anteriores permanecem disponíveis.');return}
  if(act==='f1-run'){this.runF1();return}if(act==='f1-compare'){this.compareF1();return}
  if(act==='f2-move'){this.moveF2(data.move);return}if(act==='f2-undo'){const res=this.f2.engine.undo();res.ok?this.say('F2_11',{descricao_acao:res.action}):this.error(res.error);return}
  if(act==='f3-move'){this.moveF3(data.to);return}
  if(act==='solver-run'){this.runSolver();return}
  if(act==='f4-choose'){this.chooseF4(data.mode);return}if(act==='f4-auto'){this.runF4Auto();return}if(act==='f4-next'){this.nextF4();return}if(act==='f4-inspect'){this.inspectF4();return}if(act==='f4-finish'){this.finishF4();return}
  if(act==='f5-best'){this.bestF5();return}if(act==='f5-start'){this.startF5();return}if(act==='f5-step'){this.stepF5();return}if(act==='f5-reset'||act==='f5-new'){this.init(5,true);this.ok('Selecione outro conjunto de execuções.');return}
  if(act==='export-report'){this.exportReport();return}if(act==='print-report'){window.print();return}
  // Exclui uma única execução e suas dependências, sempre mediante confirmação.
  if(act==='delete-run'){this.deleteRun(data.run);return}
  if(act==='delete-report'){this.deleteReport(data.report);return}
  // Alias do botão da versão anterior para não quebrar links/testes antigos.
  if(act==='reset-game'||act==='clear-history'){this.resetGame();return}
 }
 /** Retira uma execução. Pareceres gerados a partir dela deixam de ser válidos. */
 deleteRun(id){
  const run=this.runs.find(r=>r.run_id===id);
  if(!run){this.error('Execução não encontrada.');return}
  const updated=deleteRunAndDependents(this.runs,this.reports,id);
  const warning=updated.removedRuns>1?` Também serão removidas ${updated.removedRuns-1} execuções dependentes.`:'';
  const reports=updated.removedReports?` ${updated.removedReports} parecer(es) associado(s) serão excluídos.`:'';
  if(!window.confirm(`Excluir a execução ${id}?${warning}${reports} Esta ação não poderá ser desfeita.`))return;
  this.runs=updated.runs;this.reports=updated.reports;
  // Uma inspeção ainda aberta da F4 não pode se basear em rota excluída.
  if(run.phase===3&&this.f4?.sourceRouteRun===id)this.f4=null;
  // Desfaz seleção temporária ou relatório ativo que cite execuções excluídas.
  this.f5=null;
  this.persist();
  this.ok(`${updated.removedRuns} execução(ões) e ${updated.removedReports} parecer(es) excluídos.`);
 }
 /** O jogador também pode apagar apenas um parecer, sem apagar as runs. */
 deleteReport(id){
  if(!this.reports.some(r=>r.report_id===id)){this.error('Parecer não encontrado.');return}
  if(!window.confirm(`Excluir somente o parecer ${id}? As execuções das fases serão preservadas.`))return;
  this.reports=this.reports.filter(r=>r.report_id!==id);
  if(this.f5?.report?.report_id===id)this.f5=null;
  this.persist();this.ok('Parecer excluído. As execuções permanecem disponíveis.');
 }
 /** Volta à abertura e apaga runs, relatórios, estados temporários e mensagens. */
 resetGame(){
  if(!window.confirm('Reiniciar o jogo do zero? Todas as execuções, pontuações e pareceres salvos neste navegador serão apagados. Essa ação não pode ser desfeita.'))return;
  this.runs=[];this.reports=[];
  this.f1=this.f2=this.f3=this.f4=this.f5=null;
  this.solver={algorithm:'bfs',mode:'base',result:null};
  this.showMessages=false;this.messages=[];this.inspect={results:{}};this.screen='intro';
  this.say('N01');this.scrollToTop=true;this.persist();this.ok('Investigação reiniciada. Nenhuma execução anterior foi mantida.');
 }
 /** F1: executa ordenação e salva o resultado só se estiver correto. */
 runF1(){this.init(1);const f=this.f1;if(f.done){this.warn('A fase está concluída. Reinicie para gerar outra run.');return}
  const ids=validateRecordIds(f.lot.received);if(!ids.ok){this.error(ids.error);return}
  const result=runSort(f.lot.received,f.algorithm,compareBy(f.criterion));const integrity=sameIds(f.lot.received,result.items);const correct=f.criterion==='full'&&integrity&&isSorted(result.items,compareBy('full'));
  f.result=result;f.correct=correct;f.error=integrity?'O lote está íntegro, mas o critério escolhido não é zona → seção → horário.':'A integridade dos registros não foi preservada.';this.say('F1_05',{algoritmo:f.algorithm,comparacoes:result.comparisons,movimentacoes:result.moves,tempo_ms:result.durationMs.toFixed(3)});
  if(!correct){this.warn(f.error);return}
  f.done=true;this.save(1,{algorithm:f.algorithm,criterion:f.criterion,inputIds:f.lot.received.map(x=>x.id_registro),outputIds:result.items.map(x=>x.id_registro),metrics:{comparisons:result.comparisons,moves:result.moves,durationMs:result.durationMs,count:result.items.length},evidence:{timestamp:f.lot.timestamp,moved:[...f.lot.moved]}});
  this.say('F1_09',{quantidade_anomalos:f.lot.moved.length,timestamp_anomalo:f.lot.timestamp});
 }
 compareF1(){this.init(1);this.f1.comparison=['bubble','merge','quick'].map(a=>runSort(this.f1.lot.received,a,compareBy('full')));this.say('F1_13')}
 /** F2: encaminha uma operação validada ao motor de custódia. */
 moveF2(action){this.init(2);const f=this.f2;if(f.done)return;const result=f.engine.move(action);if(!result.ok){this.say('N08',{motivo:result.error});this.error(result.error);return}
  this.say('F2_07',{evidencia:result.item,origem:action.startsWith('queue')?'fila':'pilha',destino:action.endsWith('List')?'lista':action.endsWith('Archive')?'arquivo':'pilha'});
  if(f.engine.done){f.done=true;this.save(2,{history:f.engine.history,metrics:{actions:f.engine.actions,invalid:f.engine.invalid,sequence:f.engine.state.list}});this.say('F2_14')}
 }
 /** F3: mesma regra de vizinhança usada pelo solver. */
 moveF3(to){this.init(3);const f=this.f3;if(f.done)return;const step=moveRoute(f.current,to);if(!step.ok){f.invalid++;this.error(step.error);this.say('N08',{motivo:step.error});return}
  f.current=step.state;f.states.push({...step.state,path:[...step.state.path]});f.log.push(`${step.state.path.at(-2)} → ${to} (energia ${step.state.energy})`);
  this.say('F3_03',{origem:step.state.path.at(-2),destino:to,energia:step.state.energy});
  if(step.newClues&1)this.say('F3_08',{lote_id:LOT});if(step.newClues&2)this.say('F3_09');if(step.newClues&4)this.say('F3_10');if(step.newClues&8)this.say('F3_11');
  if(step.info)this.warn(step.info);
  if(routeWon(f.current)){
   f.done=true;this.save(3,{path:[...f.current.path],states:f.states.map(s=>({...s,path:[...s.path]})),log:[...f.log],metrics:{cost:f.current.path.length-1,energy:f.current.energy,invalid:f.invalid}});this.say('F3_16');
  }
 }
 runSolver(){const {algorithm,mode}=this.solver;const result=solveRoute(algorithm,mode);this.solver.result=result;this.say('F3_15',{algoritmo:algorithm.toUpperCase(),visitados:result.expanded,custo:result.cost??'—',tempo_ms:result.durationMs.toFixed(3)})}
 /** F4: o jogador escolhe automaticamente ou inspeciona manualmente. */
 chooseF4(mode){if(!['auto','manual'].includes(mode))return;const run=this.latest(3);if(!run){this.error('É preciso concluir a rota da Fase 3.');return}
  const solver=solveRoute('bfs');const batch=makeIndexBatch(run,solver);this.f4={mode,sourceRouteRun:run.run_id,batch,engine:mode==='manual'?new IndexingEngine(batch):null,result:null,inspection:null,done:false};this.say(mode==='manual'?'F4_08':'F4_04');
 }
 runF4Auto(){const f=this.f4;if(!f||f.mode!=='auto'||f.done)return;
  const result=indexBatch(f.batch);f.result=result;f.done=true;f.binaryReport=printBinaryTree(result.tree);
  this.save(4,{sourceRouteRun:f.sourceRouteRun,mode:'auto',records:f.batch,inspectionLog:result.actions,finalTree:result.binaryTree,authorshipEvidence:false,inspectedEvent:null,metrics:{processed:result.total,unique:result.unique,duplicates:result.duplicate,collisions:result.collisions,rotations:result.rotations,height:result.height,balanced:result.balanced}});
  this.say('F4_05',{processados:result.total,novos:result.unique,duplicados:result.duplicate,colisoes:result.collisions,rotacoes:result.rotations,altura:result.height});this.say('F4_06');
 }
 nextF4(){const f=this.f4;if(!f||f.mode!=='manual'||f.done)return;const res=f.engine.next();if(!res.ok){this.error(res.error);return}f.binaryReport=printBinaryTree(f.engine.tree);
  if(!res.inserted)this.say('F4_11');else if(res.collision)this.say('F4_13');else this.say('F4_10');
  if(f.engine.completed)this.say('F4_19');
 }
 /** F4: esta ação EXPLÍCITA é a única que revela a autoria original. */
 inspectF4(){const f=this.f4;if(!f||f.mode!=='manual'||f.done)return;const result=f.engine.inspect();if(!result.ok){this.error(result.error);return}f.inspection=result;
  // A proveniência só é revelada após este clique explícito.
  this.say('F4_15',{evento_id:result.b.evento_id,operacao:result.b.tipo_operacao,agente_executor:result.b.agente_executor,timestamp:result.b.horario_evento});
  if(result.authorship){this.say('F4_17');this.say('F4_18')}
 }
 finishF4(){const f=this.f4;if(!f||f.mode!=='manual'||f.done)return;if(!f.engine.completed){this.error(`Ainda faltam ${f.batch.length-f.engine.step} estados.`);return}
  const metrics=f.engine.stats;if(!metrics.balanced){this.error('A árvore não passou na verificação de balanceamento.');return}
  f.done=true;this.save(4,{sourceRouteRun:f.sourceRouteRun,mode:'manual',records:f.batch,inspectionLog:f.engine.events,finalTree:printBinaryTree(f.engine.tree),authorshipEvidence:f.engine.inspected,inspectedEvent:f.engine.inspected?'AUD-G-REORDER':null,metrics:{processed:metrics.total,unique:metrics.unique,duplicates:metrics.duplicates,collisions:metrics.collisions,rotations:metrics.rotations,height:metrics.height,balanced:metrics.balanced}});
  this.say(f.engine.inspected?'F4_20':'F4_19');
 }
 bestF5(){this.init(5);if(this.f5.started)return;for(let p=1;p<=4;p++)this.f5.selections[p]=bestRun(this.runs,p)?.run_id||'';const chosen4=this.runs.find(r=>r.run_id===this.f5.selections[4]);if(chosen4?.sourceRouteRun)this.f5.selections[3]=chosen4.sourceRouteRun;this.ok('Selecionadas as melhores métricas compatíveis com a origem da AVL.')}
 selectedF5(){return [1,2,3,4].map(p=>this.runs.find(r=>r.run_id===this.f5.selections[p]&&r.phase===p))}
 /** F5: trava a seleção das quatro runs enquanto se verifica a trilha. */
 startF5(){this.init(5);const selected=this.selectedF5(),check=validateSelection(selected);if(!check.ok){this.error(check.error);this.say('F5_04');return}
  this.f5.started=true;this.f5.selectedRuns=selected;this.f5.stages=[];this.say('F5_06',{lote_id:LOT});this.ok('Seleção compatível. Execute as verificações uma a uma.')}
 /** F5: roda os cinco controles de consistência antes de emitir o parecer. */
 stepF5(){const f=this.f5;if(!f.started)return;if(f.stages.some(x=>!x.ok)){this.error('Corrija a seleção e reinicie a auditoria.');return}
  if(f.stages.length<5){const result=auditStage(f.stages.length,f.selectedRuns);f.stages.push(result);if(!result.ok){this.error(result.error||'Verificação não concluída.');this.say('F5_14',{motivo:result.error});return}
   this.ok(`${result.label}: ${result.detail}`);if(f.stages.length===5)this.say('F5_11',{cenarios:2});return}
  const report=buildReport(f.selectedRuns,f.stages);f.report=report;this.reports.push(report);this.persist();this.say('F5_13',{pontuacao:report.score,completude:`${report.completeness}/4`});this.say(report.classification==='A'?'EA_03':'EB_03');this.scrollToTop=true;this.ok('Parecer emitido. O relatório pode ser exportado ou impresso.')
 }
 /** Exemplos de inspeção docente. Não salva runs nem altera etapas narrativas. */
 runInspection(kind) {
  let output='';
  if(kind==='sort'){
   const lot=createLot(SEED);
   output=['Registros: '+lot.received.length,
    ...['bubble','merge','quick'].map(a=>{
      const r=runSort(lot.received,a,compareBy('full'));
      return `${a}: ordenado=${isSorted(r.items,compareBy('full'))}; íntegro=${sameIds(lot.received,r.items)}; comparações=${r.comparisons}; movimentos=${r.moves}`;
    })].join('\n');
  } else if(kind==='structures'){
   // A inspeção docente deve RESOLVER o mesmo enigma da Fase 2,
   // e não apenas testar operações isoladas com duas evidências.
   const trace=custodyInspectionTrace();
   if(!trace.ok)throw Error(trace.error);
   const fmt=items=>items.length?items.join(' → '):'(vazia)';
   const structureLines=state=>[
    `   Fila (FIFO; saída à esquerda): ${fmt(state.queue)}`,
    `   Pilha (LIFO; topo à direita): ${fmt(state.stack)}`,
    `   Lista ligada (custódia): ${fmt(state.list)}`,
    `   Arquivo: ${fmt(state.archive)}`
   ];
   output=[
    'FASE 2 — SOLUÇÃO DO ENIGMA DE CUSTÓDIA',
    'Entrada: E1 → E2 → E3 → E4 → E5 → E6',
    'Objetivo: E2 → E4 → E1 → E6 | arquivar E3 e E5',
    `BFS: ${trace.solution.length} movimentações mínimas; ${trace.solution.visited} estados distintos identificados.`,
    '',
    'ESTADO INICIAL',
    ...structureLines(trace.steps[0].state),
    ...trace.steps.slice(1).flatMap(step=>[
     '',
     `PASSO ${step.number} — ${step.title}: ${step.item}`,
     ...structureLines(step.state)
    ]),
    '',
    'VERIFICAÇÃO FINAL',
    `   Cadeia: ${fmt(trace.final.list)}`,
    `   Arquivadas: ${fmt(trace.final.archive)}`,
    `   Fila vazia: ${trace.final.queue.length===0?'SIM':'NÃO'} | Pilha vazia: ${trace.final.stack.length===0?'SIM':'NÃO'}`,
    `   Histórico reexecutado pelas regras: ${trace.replayed?'VÁLIDO':'INVÁLIDO'}`,
    `   DESAFIO CONCLUÍDO: ${trace.ok?'SIM':'NÃO'}`,
    '',
    'Estruturas próprias: Queue (dequeue), Stack (push/pop) e LinkedList (insertEnd).',
    'Busca/remoção na lista, desfazer e casos-limite também são verificados nos testes automatizados.',
    'Esta demonstração não modifica o progresso nem os resultados salvos.'
   ].join('\n');
  } else if(kind==='graph'){
   output=['base','expanded'].flatMap(mode=>{
    const bfs=solveRoute('bfs',mode);
    const dfs=solveRoute('dfs',mode);
    const withoutPruning=solveRoute('dfs',mode,12,false);
    return [
      `${mode} BFS: caminho ${bfs.path.join(' -> ')}; custo ${bfs.cost}; expandidos ${bfs.expanded}; duplicatas ${bfs.duplicates}`,
      `${mode} DFS COM PODA: caminho ${dfs.path.join(' -> ')}; custo ${dfs.cost}; expandidos ${dfs.expanded}; duplicatas ${dfs.duplicates}; estados dominados ${dfs.dominated}`,
      `${mode} DFS SEM PODA: expandidos ${withoutPruning.expanded}; custo ${withoutPruning.cost}`,
      'Regra de dominância: mesma posição, pistas e portas; energia menor/igual. Pistas novas preservam o estado.'
    ];
   }).join('\n');
  } else if(kind==='avl'){
   const lines=[];
   for(const [type,values] of [['Direita',[30,20,10]],['Esquerda',[10,20,30]],['Esquerda-direita',[30,10,20]],['Direita-esquerda',[10,30,20]]]){
     const tree=new AVLTree((a,b)=>a-b);
     for(const v of values)tree.insert(v,v);
     const hit=tree.searchTrace(20),miss=tree.searchTrace(99);
     lines.push(`${type}: ordem ${values.join(', ')}; rotações ${tree.rotations}; balanceada=${tree.validate()}; busca 20=${hit.found}; busca 99=${miss.found}`);
     lines.push(printBinaryTree(tree));
   }
   output=lines.join('\n');
  } else if(kind==='integration'){
   // Runs sintéticas em memória: verificamos auditStage e buildReport de verdade.
   const route=solveRoute('bfs','base'),lot=createLot(SEED);
   const order=runSort(lot.received,'merge',compareBy('full'));
   const r1=makeRun(1,{algorithm:'merge',criterion:'full',outputIds:order.items.map(x=>x.id_registro),metrics:{comparisons:order.comparisons,moves:order.moves}});
   const engine=new CustodyEngine();custodyShortest().path.forEach(a=>engine.move(a));
   const r2=makeRun(2,{history:engine.history,metrics:{actions:engine.actions}});
   let curr=routeStart();const states=[curr];
   for(const node of route.path.slice(1)){curr=moveRoute(curr,node).state;states.push(curr)}
   const r3=makeRun(3,{path:route.path,states,metrics:{cost:route.cost}});
   const batch=makeIndexBatch(r3,route),indexed=indexBatch(batch);
   const r4=makeRun(4,{sourceRouteRun:r3.run_id,mode:'auto',records:batch,metrics:{processed:indexed.total,unique:indexed.unique,duplicates:indexed.duplicate,collisions:indexed.collisions,rotations:indexed.rotations,height:indexed.height}});
   const selected=[r1,r2,r3,r4],validated=validateSelection(selected),stages=[0,1,2,3,4].map(i=>auditStage(i,selected));
   const allOk=validated.ok&&stages.every(x=>x.ok);
   const report=allOk?buildReport(selected,stages):null;
   output=`Seleção compatível: ${validated.ok}\nEtapas validadas: ${stages.filter(x=>x.ok).length}/5\nRota reconstruída: ${route.path.join(' -> ')}\nAVL balanceada: ${indexed.balanced}\nParecer simulado: ${report?'Final '+report.classification+', pontuação '+report.score:'falha de consistência'}\nResultado não salvo no histórico.`;
  } else throw Error('Módulo de inspeção desconhecido.');
  this.inspect.results[kind]=output;
  this.ok('Demonstração realizada. Nenhum resultado do jogo foi modificado.');
 }
 /** Salva log da AVL da fase em arquivo legível para o relatório técnico. */
 downloadAVL() {
  const f=this.f4,tree=f?.engine?.tree||f?.result?.tree;
  const events=f?.engine?.events||f?.result?.actions;
  if(!tree||!events?.length){this.error('Não há inserções processadas para exportar.');return;}
  const text=avlInspectionReport(events,tree);
  const blob=new Blob([text],{type:'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='urna-logica-avl-inspecao.txt';document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 exportReport(){const report=this.f5?.report;if(!report)return;const blob=new Blob([JSON.stringify(report,null,2)],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`${report.report_id}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
}
new UrnaApp();
