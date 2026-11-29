/**
 * REGRAS DO JOGO E AUDITORIA
 *
 * Este arquivo conhece as estruturas/algoritmos, mas não acessa o DOM.
 * Organiza: triagem, movimento no grafo, estados, indexação AVL,
 * histórico de execuções e validação da auditoria final.
 */
import {SEED,LOT,VERSION,EVIDENCES,TARGET,ARCHIVE,ROOMS,F4_EVENTS,graph,createLot} from './dados.js';
import {Stack,Queue,LinkedList,AVLTree,runSort,compareBy,sameIds,isSorted,benchmarkSorts,exploreStates,printBinaryTree} from './algoritmos.js';

// =========== CADEIA DE CUSTÓDIA ===========
export const ACTIONS=[['queueStack','Fila → Pilha'],['queueList','Fila → Lista'],['queueArchive','Fila → Arquivo'],['stackList','Pilha → Lista'],['stackArchive','Pilha → Arquivo']];
/** Começo da Fase 2: seis evidências entram na fila em ordem de chegada. */
export function custodyInitial(){return {queue:[...EVIDENCES],stack:[],list:[],archive:[]}}
export function custodyKey(s){return [s.queue.join('.'),s.stack.join('.'),s.list.join('.'),s.archive.join('.')].join('|')}
export function custodyWon(s){return s.queue.length===0&&s.stack.length===0&&s.list.join(',')===TARGET.join(',')&&[...s.archive].sort().join(',')===ARCHIVE.join(',')}
/** Cada movimento é validado ANTES da alteração: operação inválida não perde evidências. */
export function custodyTransition(s,action){
 const t={queue:[...s.queue],stack:[...s.stack],list:[...s.list],archive:[...s.archive]};
 const fromQueue=action.startsWith('queue'),fromStack=action.startsWith('stack');
 if(!fromQueue&&!fromStack)return {ok:false,error:'Movimentação desconhecida'};
 const item=fromQueue?t.queue[0]:t.stack.at(-1);
 if(item===undefined)return {ok:false,error:fromQueue?'A fila está vazia.':'A pilha está vazia.'};
 const toList=action.endsWith('List'),toArchive=action.endsWith('Archive');
 if(toList&&item!==TARGET[t.list.length])return {ok:false,error:`A trilha espera ${TARGET[t.list.length]||'nenhuma evidência adicional'}, não ${item}.`};
 if(toArchive&&!ARCHIVE.includes(item))return {ok:false,error:`${item} é necessário na trilha e não pode ser arquivado.`};
 if(fromQueue)t.queue.shift();else t.stack.pop();
 if(action==='queueStack')t.stack.push(item);
 else if(toList)t.list.push(item);
 else if(toArchive)t.archive.push(item);
 else return {ok:false,error:'Destino inválido.'};
 return {ok:true,state:t,item,action};
}
/** Controla fila/pilha/lista e a pilha adicional de desfazer (undo). */
export class CustodyEngine{
 constructor(){this.reset()}
 reset(){this.queue=new Queue(EVIDENCES);this.stack=new Stack();this.list=new LinkedList();this.archive=new LinkedList();this.undoStack=new Stack();this.history=[];this.actions=0;this.invalid=0}
 get state(){return {queue:this.queue.toArray(),stack:this.stack.toArray(),list:this.list.toArray(),archive:this.archive.toArray()}}
 setState(s){this.queue=new Queue(s.queue);this.stack=new Stack(s.stack);this.list=new LinkedList(s.list);this.archive=new LinkedList(s.archive)}
 move(action){const before=this.state,result=custodyTransition(before,action);if(!result.ok){this.invalid++;return result}this.undoStack.push({before,action,item:result.item});this.setState(result.state);this.history.push({action,item:result.item});this.actions++;return result}
 undo(){const last=this.undoStack.pop();if(!last)return {ok:false,error:'Não há movimentações para desfazer.'};this.setState(last.before);this.history.push({action:'undo',item:last.item,undone:last.action});this.actions++;return {ok:true,item:last.item,action:last.action}}
 get done(){return custodyWon(this.state)}
}
/** Busca largura que calcula o menor número de ações válidas da Fase 2. */
export function custodyShortest(){// BFS no mesmo motor de regras do modo manual.
 const queue=new Queue([{state:custodyInitial(),path:[]}]),seen=new Set([custodyKey(custodyInitial())]);
 while(!queue.isEmpty()){
  const {state,path}=queue.dequeue();if(custodyWon(state))return {length:path.length,path,visited:seen.size};
  for(const [action] of ACTIONS){const step=custodyTransition(state,action);if(!step.ok)continue;const k=custodyKey(step.state);if(!seen.has(k)){seen.add(k);queue.enqueue({state:step.state,path:[...path,action]})}}
 }
 return null;
}
/**
 * Demonstração docente da Fase 2: usa a BFS para encontrar uma solução
 * e o MESMO CustodyEngine do modo manual para executar cada movimento.
 * Não modifica execuções salvas nem altera o estado da partida.
 * O rastro registra as quatro estruturas depois de cada operação.
 */
export function custodyInspectionTrace(){
 const solution=custodyShortest();
 if(!solution)return {ok:false,error:'A busca não encontrou uma solução para o desafio de custódia.'};
 const engine=new CustodyEngine();
 const steps=[{number:0,action:null,item:null,state:engine.state}];
 for(const [index,action] of solution.path.entries()){
  const movement=engine.move(action);
  if(!movement.ok)return {ok:false,error:`Ação ${index+1} inválida: ${movement.error}`};
  const title=ACTIONS.find(([name])=>name===action)?.[1]||action;
  steps.push({number:index+1,action,title,item:movement.item,state:engine.state});
 }
 const checked=replayCustody(engine.history);
 const ok=engine.done&&checked.ok&&engine.actions===solution.length;
 return {ok,error:ok?null:'A sequência não concluiu ou não foi reproduzida corretamente.',
  steps,solution,final:engine.state,replayed:checked.ok,history:engine.history};
}

/** Reproduz um histórico salvo em vez de confiar em um contador declarado. */
export function replayCustody(history){let state=custodyInitial(),undo=new Stack(),count=0;for(const step of history){if(step.action==='undo'){const last=undo.pop();if(!last)return {ok:false,error:'Desfazer sem histórico'};state=last;count++;continue}const res=custodyTransition(state,step.action);if(!res.ok||res.item!==step.item)return {ok:false,error:`Movimento inválido: ${step.action}`};undo.push(state);state=res.state;count++;}return {ok:custodyWon(state),state,count,error:custodyWon(state)?null:'Trilha incompleta'};}


// =========== GRAFO E TRANSIÇÕES ===========
const S=1,A=2,W=4,G=8;
export const BITS={sequencia:S,autenticacao:A,oeste:W,reprocessamento:G};
/** Estado completo inclui posição, pistas, portas e energia. */
export function routeStart(energy=12){return {pos:'A',flags:0,doors:0,energy,path:['A']}}
export function decodeFlags(flags){return {sequencia:!!(flags&S),autenticacao:!!(flags&A),oeste:!!(flags&W),reprocessamento:!!(flags&G)}}
/** Uma chave com todos os atributos que diferenciam estados na busca. */
export function routeKey(state){return [state.pos,state.flags,state.doors,state.energy].join('|')}
export function routeSummaryKey(state){return routeKey(state)}
export function routeWon(state){return state.pos==='F'&&(state.flags&(S|A|W|G))===(S|A|W|G)}
/** Mesma função de transição usada pelo jogo manual e pelo solver. */
export function moveRoute(state,to,g=graph()){
 if(!g.adj[state.pos]?.includes(to))return {ok:false,error:`Não existe conexão entre ${state.pos} e ${to}.`};
 if(state.energy<=0)return {ok:false,error:`Energia insuficiente para chegar a ${to}.`};
 if(to==='E'&&!(state.flags&S))return {ok:false,error:'O Arquivo Oeste exige a pista de sequência obtida em C.'};
 if(to==='G'&&((state.flags&(A|W))!==(A|W)))return {ok:false,error:'O nó G exige autenticação em D e passagem pelo Arquivo Oeste E.'};
 let flags=state.flags;
 if(to==='C')flags|=S;
 if(to==='D')flags|=A;
 if(to==='E')flags|=W;
 if(to==='G')flags|=G;
 let doors=((flags&S)?1:0)|((flags&(A|W))===(A|W)?2:0);
 const next={pos:to,flags,doors,energy:state.energy-1,path:[...state.path,to]};
 return {ok:true,state:next,newClues:flags&~state.flags,goal:routeWon(next),info:to==='F'&&!routeWon(next)?'O Centro de Validação exige todas as pistas e o exame do nó G.':null};
}
export function routeNeighbors(state,g=graph()){return (g.adj[state.pos]||[]).map(to=>moveRoute(state,to,g)).filter(x=>x.ok).map(x=>x.state)}
export function roomName(id){return ROOMS[id]||id}
/** Refaz passo a passo a rota indicada e rejeita conexões/portas inválidas. */
export function replayRoute(path,g=graph(),energy=12){if(!Array.isArray(path)||path[0]!=='A')return {ok:false,error:'O caminho não começa em A.'};let current=routeStart(energy);for(const dest of path.slice(1)){const step=moveRoute(current,dest,g);if(!step.ok)return {ok:false,error:step.error};current=step.state;}return {ok:routeWon(current),state:current,error:routeWon(current)?null:'O caminho não cumpre todas as condições.'}}


/**
 * Adapta BFS/DFS genéricas ao grafo e às regras de Verídia.
 * Modo manual e solver usam a mesma função moveRoute() para transições.
 */
export function solveRoute(algorithm='bfs', mode='base', energy=12, pruneDominated=true){
  const g=graph(mode);
  return exploreStates({
    algorithm,mode,start:routeStart(energy),
    neighbors:state=>routeNeighbors(state,g),
    isGoal:routeWon,key:routeKey,
    exhausted:state=>state.energy<=0,
    // Poda por dominância SOMENTE na DFS. Posição, pistas e portas precisam
    // coincidir; estado com energia maior oferece as mesmas possibilidades.
    // Mantemos energia na chave integral para a AVL (identidade exata).
    dominanceKey:algorithm==='dfs'&&pruneDominated?
      state=>[state.pos,state.flags,state.doors].join('|'):undefined,
    dominanceResource:algorithm==='dfs'&&pruneDominated?
      state=>state.energy:undefined
  });
}

// =========== INDEXAÇÃO DE ESTADOS ===========
// Proveniência faz parte do contexto semântico do estado para este módulo.
/** A chave INTEGRAL diferencia operações de leitura e reprocessamento. */
export function indexKey(record){return `${routeSummaryKey(record)}|${record.eventId||'MOVIMENTO'}`}
/** O resumo público omite a operação; daí surgem coincidências aparentes. */
export function publicKey(record){return routeSummaryKey(record)}
/** Estados vindos da F3, expansões do solver, uma duplicidade e o par suspeito. */
export function makeIndexBatch(routeRun,solver){
 const routeStates=(routeRun?.states||[]).map((s,i)=>({...s,eventId:null,uid:`R${i+1}`}));
 const expansions=solver.expandedStates.slice(0,8).map((s,i)=>({...s,eventId:null,uid:`X${i+1}`}));
 const base=[...routeStates,...expansions];
 // G pertence à rota validada. Os dois eventos compartilham o resumo, mas não o contexto.
 const g=routeStates.find(s=>s.pos==='G')||solver.expandedStates.find(s=>s.pos==='G');
 if(!g)throw Error('Não foi encontrado estado de G na rota analisada.');
 const read={...g,uid:'G-LEITURA',eventId:'AUD-G-READ'},reorder={...g,uid:'G-REPROCESSAMENTO',eventId:'AUD-G-REORDER'};
 // Inserção deliberada do par semelhante e de uma repetição integral para testes de indexação.
 return [...base.slice(0,5),read,...base.slice(5),reorder,{...read,uid:'G-LEITURA-REPETIDO'}];
}
/** Processa um estado registrando busca, inserção, rotações e impressão binária.
 * A consulta ANTES da inserção distingue busca existente/inexistente (aulas 07-08).
 */
function indexOne(tree, record, summary) {
 const key=indexKey(record),pub=publicKey(record),previous=summary.get(pub)||[];
 const collision=previous.some(k=>k!==key);
 const search=tree.searchTrace(key);
 const before=printBinaryTree(tree);
 const previousRotations=tree.rotations;
 const inserted=search.found ? false : tree.insert(key,record);
 const rotations=tree.rotationLog.slice(previousRotations);
 if(!previous.includes(key))summary.set(pub,[...previous,key]);
 return {uid:record.uid,key,publicKey:pub,found:search.found,visited:search.visited,
  inserted,collision,rotations,before,after:printBinaryTree(tree),
  rotationCount:tree.rotations,treeHeight:tree.heightTotal,
  balanced:tree.validate()};
}
/** Indexa todos os estados; o relatório inclui consultas e transformações da árvore. */
export function indexBatch(batch) {
 const tree=new AVLTree(),summary=new Map(),actions=[];
 let duplicate=0,collisions=0;
 for(const record of batch){
   const event=indexOne(tree,record,summary);
   if(event.found)duplicate++;
   if(event.collision)collisions++;
   actions.push(event);
 }
 return {tree,actions,total:batch.length,unique:tree.size,duplicate,collisions,
   rotations:tree.rotations,height:tree.heightTotal,balanced:tree.validate(),
   binaryTree:printBinaryTree(tree)};
}
/** Modo manual da F4: mesma rotina da indexação automática, estado por estado. */
export class IndexingEngine {
 constructor(batch) {
  this.batch=batch;this.tree=new AVLTree();this.summary=new Map();this.step=0;
  this.duplicate=0;this.collisions=0;this.inspected=false;this.last=null;
  this.inspection=null;this.events=[];
 }
 next() {
  if(this.step>=this.batch.length)return {ok:false,error:'Todos os estados foram processados.'};
  const record=this.batch[this.step++];
  const event=indexOne(this.tree,record,this.summary);
  if(event.found)this.duplicate++;
  if(event.collision)this.collisions++;
  this.last={...event,record};this.events.push(event);
  return {ok:true,...this.last};
 }
 inspect(){
  const seen=this.batch.slice(0,this.step);let pair=null;
  for(let i=seen.length-1;i>=0;i--){const a=seen[i];if(!a.eventId)continue;
   const b=seen.slice(0,i).find(x=>x.eventId&&publicKey(x)===publicKey(a)&&indexKey(x)!==indexKey(a));
   if(b){pair=[b,a];break}
  }
  if(!pair)return {ok:false,error:'Ainda não há dois registros originais distintos para comparação.'};
  const other=F4_EVENTS[pair[0].eventId],original=F4_EVENTS[pair[1].eventId];
  this.inspection={a:other,b:original};
  if([other,original].some(x=>x.agente_executor==='VERA-AUDIT-01'&&x.tipo_operacao==='REORDER_BATCH'))this.inspected=true;
  return {ok:true,...this.inspection,authorship:this.inspected};
 }
 get canInspect(){const records=this.batch.slice(0,this.step);return records.some((a,i)=>a.eventId&&records.slice(0,i).some(b=>b.eventId&&publicKey(a)===publicKey(b)&&indexKey(a)!==indexKey(b)))}
 get completed(){return this.step>=this.batch.length}
 get stats(){return {total:this.step,unique:this.tree.size,duplicates:this.duplicate,
  collisions:this.collisions,rotations:this.tree.rotations,height:this.tree.heightTotal,balanced:this.tree.validate()}}
}

/** Relatório técnico da fase 4, em texto puro, possível de salvar sem servidor. */
export function avlInspectionReport(events,tree) {
 const lines=['URNA LÓGICA — FASE 4 / ÍNDICE AVL',
  'A cada estado: busca por chave integral; se ausente, inserção e balanceamento.',
  'Impressão binária: subárvore direita → raiz → esquerda (Aula 07, pp. 46-47).',''];
 events.forEach((a,i)=>{
  lines.push(`${i+1}. ${a.uid} | ${a.found?'CHAVE ENCONTRADA (duplicata)':'CHAVE NÃO ENCONTRADA (novo estado)'}`);
  lines.push(`   Chave: ${a.key}`);
  lines.push(`   Busca visitou: ${a.visited.length?a.visited.join(' -> '):'(árvore vazia)'}`);
  lines.push(`   Resultado: ${a.inserted?'inserido':'não inserido'} | resumo coincidente: ${a.collision?'sim':'não'}`);
  lines.push(`   Altura: ${a.treeHeight} | rotações acumuladas: ${a.rotationCount}`);
  if(a.rotations.length){
   lines.push('   Rotações: '+a.rotations.map(r=>`${r.type} no pivô ${r.pivot}`).join('; '));
   lines.push('   ANTES:','   '+a.before.replaceAll('\n','\n   '),'   DEPOIS:','   '+a.after.replaceAll('\n','\n   '));
  }
  lines.push('');
 });
 lines.push('ÁRVORE FINAL',printBinaryTree(tree),'',`Balanceamento válido: ${tree.validate()?'sim':'não'}`);
 return lines.join('\n');
}

// =========== HISTÓRICO E PROGRESSÃO ===========
/** Isola somente execuções concluídas da fase e do lote atual. */
export function phaseRuns(runs,p){return runs.filter(r=>r.phase===p&&r.status==='CONCLUIDA'&&r.lote_id===LOT&&r.seed===SEED&&r.version===VERSION)}
/** Fases são liberadas após pelo menos uma execução de cada fase anterior. */
export function isUnlocked(runs,p){return p===1||Array.from({length:p-1},(_,i)=>i+1).every(x=>phaseRuns(runs,x).length>0)}
/** "Melhor" usa métricas apropriadas a cada fase; não é ótimo universal. */
export function bestRun(runs,phase){const list=phaseRuns(runs,phase);if(!list.length)return null;return [...list].sort((a,b)=>{
 if(phase===1)return (a.metrics.comparisons+a.metrics.moves)-(b.metrics.comparisons+b.metrics.moves);
 if(phase===2)return a.metrics.actions-b.metrics.actions;
 if(phase===3)return a.metrics.cost-b.metrics.cost;
 return new Date(b.completedAt)-new Date(a.completedAt);
 })[0];}


// =========== AUDITORIA INTEGRADA ===========
/** F5 só aceita quatro runs concluídas do MESMO lote/seed/versão. */
export function validateSelection(selected){
 if(selected.length!==4||selected.some(x=>!x||x.status!=='CONCLUIDA'))return {ok:false,error:'Selecione uma execução concluída de cada uma das quatro fases.'};
 if(!selected.every((x,i)=>x.phase===i+1))return {ok:false,error:'As execuções foram selecionadas nas fases incorretas.'};
 if(!selected.every(x=>x.lote_id===LOT&&x.seed===SEED&&x.version===VERSION))return {ok:false,error:'Lote, seed ou versão de dados incompatíveis.'};
 if(selected[3].sourceRouteRun!==selected[2].run_id)return {ok:false,error:'A AVL selecionada foi produzida a partir de outra execução da Fase 3. Escolha a rota correspondente.'};
 return {ok:true};
}
/** Cada uma das cinco etapas é calculada novamente, não apenas lida do histórico. */
export function auditStage(stage,selected){
 const [f1,f2,f3,f4]=selected;const lot=createLot(SEED);
 if(stage===0){
  const result=runSort(lot.received,f1.algorithm,compareBy(f1.criterion));const okay=f1.criterion==='full'&&sameIds(lot.received,result.items)&&isSorted(result.items,compareBy('full'))&&result.items.map(x=>x.id_registro).join('|')===f1.outputIds.join('|');
  return {ok:okay,label:'Integridade e ordenação',detail:`${result.items.length} registros; ${result.comparisons} comparações e ${result.moves} movimentações.`,data:result,error:okay?'':'Os dados ou a ordenação selecionados não foram reproduzidos.'};
 }
 if(stage===1){const r=replayCustody(f2.history);return {ok:r.ok,label:'Cadeia de custódia',detail:`Trilha: ${r.state.list.join(' → ')}; ${r.count} ações reexecutadas.`,data:r,error:r.error}}
 if(stage===2){const r=replayRoute(f3.path,graph('base'));return {ok:r.ok&&r.state.path.length-1===f3.metrics.cost,label:'Percurso auditado',detail:`Rota: ${r.state?.path?.join(' → ')}; custo ${r.state?.path?.length-1}.`,data:r,error:r.error}}
 if(stage===3){const r=indexBatch(f4.records);const okay=r.balanced&&r.total===f4.metrics.processed&&r.duplicate===f4.metrics.duplicates&&r.unique===f4.metrics.unique;
  return {ok:okay,label:'Índice de estados',detail:`${r.unique} únicos; ${r.duplicate} duplicados reais; ${r.collisions} coincidências de resumo; ${r.rotations} rotações.`,data:r,error:okay?'':'A AVL não reproduziu as métricas da run.'};
 }
 if(stage===4){const searches=['base','expanded'].flatMap(mode=>['bfs','dfs'].map(algorithm=>solveRoute(algorithm,mode)));
  const okay=searches.every(x=>x.found&&x.cost!==null);
  // Ordenação adicional, exigida pela seção 9.3, usando o Merge Sort próprio.
  const sorted=runSort(searches,'merge',(a,b)=>a.expanded-b.expanded||a.cost-b.cost);
  return {ok:okay,label:'Solver, comparação e ordenação',detail:`BFS/DFS executadas em 2 cenários; ${sorted.comparisons} comparações na ordenação das métricas por estados explorados.`,data:{searches,sorted:sorted.items,sortMetrics:sorted},error:okay?'':'Uma busca não encontrou caminho nos cenários definidos.'};
 }
 throw Error('Etapa inválida');
}
const clamp=x=>Math.max(0,Math.min(1,x));
/** Compara as runs selecionadas a referências calculadas e decide Final A/B. */
export function buildReport(selected,stages){
 const [f1,f2,f3,f4]=selected;
 if(stages.length!==5||stages.some(x=>!x.ok))throw Error('As cinco verificações precisam ser concluídas.');
 const lot=createLot(SEED);const order=['bubble','merge','quick'].map(algorithm=>runSort(lot.received,algorithm,compareBy('full')));
 const minSort=Math.min(...order.map(x=>x.comparisons+x.moves));
 const sortRatio=clamp(minSort/(f1.metrics.comparisons+f1.metrics.moves||1));
 const custMin=custodyShortest();
 const custodyRatio=clamp(custMin.length/f2.metrics.actions);
 const searches=stages[4].data.searches,bfs=searches.find(s=>s.mode==='base'&&s.algorithm==='bfs'),dfs=searches.find(s=>s.mode==='base'&&s.algorithm==='dfs');
 const routeRatio=clamp(bfs.cost/f3.metrics.cost);
 const points={f1:12+8*sortRatio,f2:12+8*custodyRatio,f3:15+10*routeRatio,f4:stages[3].data.balanced?20:0,f5:15};
 const score=Math.round(Object.values(points).reduce((a,b)=>a+b,0));
 const authorship=!!(f4.mode==='manual'&&f4.authorshipEvidence&&f4.inspectedEvent==='AUD-G-REORDER');
 const classification=authorship?'A':'B';
 const sortingBenchmarks=benchmarkSorts([12,100,1000],3,SEED);
 return {report_id:`AUD-${Date.now().toString(36).toUpperCase()}`,createdAt:new Date().toISOString(),lote_id:LOT,seed:SEED,runs:selected.map(x=>x.run_id),classification,score,points,completeness:authorship?4:3,sortingBenchmarks,sortComparisons:order.map(x=>({algorithm:x.algorithm,comparisons:x.comparisons,moves:x.moves,durationMs:x.durationMs})),custodyMinimum:custMin.length,custodySteps:f2.metrics.actions,routeMinimum:bfs.cost,routePlayer:f3.metrics.cost,routePath:f3.path,bfs,dfs,searches:searches.map(s=>({...s,expandedStates:undefined})),avl:{...f4.metrics},evidence:authorship?{evento_id:'AUD-G-REORDER',agente_executor:'VERA-AUDIT-01',tipo_operacao:'REORDER_BATCH'}:null,orderedSearches:stages[4].data.sorted.map(s=>({algorithm:s.algorithm,mode:s.mode,expanded:s.expanded,cost:s.cost})),verifiedSteps:stages.map(x=>({label:x.label,detail:x.detail,ok:x.ok}))};
}


/**
 * Remove uma run concluída. Uma run da Fase 4 depende da run da Fase 3
 * utilizada para gerar os estados. Pareceres que citam runs excluídas
 * também são excluídos, pois não poderiam mais ser reproduzidos.
 * Não modifica os arrays recebidos.
 */
export function deleteRunAndDependents(runs, reports, runId){
  const target=runs.find(r=>r.run_id===runId);
  if(!target)return {runs:[...runs],reports:[...reports],removedRuns:0,removedReports:0};
  const ids=new Set([runId]);
  if(target.phase===3){
    for(const run of runs){
      if(run.phase===4&&run.sourceRouteRun===runId)ids.add(run.run_id);
    }
  }
  const nextRuns=runs.filter(run=>!ids.has(run.run_id));
  const nextReports=reports.filter(report=>!(report.runs||[]).some(id=>ids.has(id)));
  return {runs:nextRuns,reports:nextReports,removedRuns:runs.length-nextRuns.length,removedReports:reports.length-nextReports.length};
}
