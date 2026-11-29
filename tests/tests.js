// Testes da disciplina: executam os algoritmos e as regras, sem HTML.
import {Stack,Queue,LinkedList,AVLTree,printBinaryTree,runSort,compareBy,isSorted,sameIds} from '../src/algoritmos.js';
import {SEED,TARGET,graph,createLot,makeRun,validateRecordIds} from '../src/dados.js';
import {CustodyEngine,custodyInitial,custodyTransition,custodyShortest,custodyInspectionTrace,replayCustody,routeStart,moveRoute,routeKey,routeWon,replayRoute,routeNeighbors,solveRoute,IndexingEngine,indexBatch,avlInspectionReport,makeIndexBatch,indexKey,publicKey,deleteRunAndDependents,validateSelection,auditStage,buildReport} from '../src/regras.js';
function assert(value,message='Condição falsa'){if(!value)throw Error(message)}
function equal(a,b){assert(JSON.stringify(a)===JSON.stringify(b),`Esperado ${JSON.stringify(b)}; recebido ${JSON.stringify(a)}`)}
export function runTests(){const tests=[];function test(title,fn){try{fn();tests.push({title,ok:true})}catch(err){tests.push({title,ok:false,error:err.message})}}
 test('Stack: vazia, push/pop/peek e LIFO',()=>{const s=new Stack();equal(s.pop(),undefined);s.push(1);s.push(2);equal(s.peek(),2);equal([s.pop(),s.pop()],[2,1]);assert(s.isEmpty())});
 test('Queue: vazia, enqueue/dequeue e FIFO',()=>{const q=new Queue();equal(q.dequeue(),undefined);[1,2,3].forEach(x=>q.enqueue(x));equal(q.front(),1);equal([q.dequeue(),q.dequeue(),q.dequeue()],[1,2,3]);assert(q.isEmpty())});
 test('Queue: muitas remoções preservam a ordem',()=>{const q=new Queue(Array.from({length:160},(_,i)=>i));for(let i=0;i<160;i++)equal(q.dequeue(),i)});
 test('LinkedList: inserir início/meio/fim e percorrer',()=>{const l=new LinkedList();l.insertStart('B');l.insertStart('A');l.insertEnd('D');l.insertAt(2,'C');equal(l.toArray(),['A','B','C','D']);equal(l.first,'A');equal(l.last,'D')});
 test('LinkedList: remover início/meio/fim',()=>{const l=new LinkedList(['A','B','C','D']);equal(l.removeStart(),'A');equal(l.removeAt(1),'C');equal(l.removeEnd(),'D');equal(l.toArray(),['B']);equal(l.find('X'),-1);equal(l.removeAt(99),undefined)});
 test('LinkedList: vazio e elemento único',()=>{const l=new LinkedList();equal(l.removeStart(),undefined);l.insertEnd(1);equal(l.removeEnd(),1);assert(!l.length)});
 for(const [label,values] of [['LL',[30,20,10]],['RR',[10,20,30]],['LR',[30,10,20]],['RL',[10,30,20]]])test(`AVL: rotação ${label}, balanceamento e busca`,()=>{const t=new AVLTree((a,b)=>a-b);for(const x of values)t.insert(x,x);equal(t.root.key,20);assert(t.rotations>=1);assert(t.validate());equal(t.search(10),10);equal(t.search(99),undefined)});
 test('AVL: impressão binária direita-raiz-esquerda com NULL',()=>{const t=new AVLTree((a,b)=>a-b);[20,10,30].forEach(x=>t.insert(x));const lines=printBinaryTree(t).split('\n');assert(lines.indexOf('20')>lines.indexOf('    30'));assert(lines.indexOf('20')<lines.indexOf('    10'));assert(lines.filter(x=>x.trim()==='NULL').length===4)});
 test('AVL: busca com rastro distingue chaves existentes e inexistentes',()=>{const t=new AVLTree((a,b)=>a-b);[30,20,10].forEach(x=>t.insert(x));assert(t.searchTrace(20).found);assert(!t.searchTrace(99).found);assert(t.searchTrace(99).visited.length>0)});
 test('AVL: duplicidade integral não é inserida',()=>{const t=new AVLTree();assert(t.insert('a',1));assert(!t.insert('a',2));equal(t.size,1);assert(t.validate())});
 test('Registro: identificador duplicado ou ausente é rejeitado',()=>{const lot=createLot(),bad=[...lot.received,{...lot.received[0]}];assert(!validateRecordIds(bad).ok);assert(!validateRecordIds([{timestamp:'00:00'}]).ok);assert(validateRecordIds(lot.received).ok)});
 test('Seed reproduzível: lote e permutação',()=>{const a=createLot(SEED),b=createLot(SEED);equal(a.received,b.received);equal(a.moved,b.moved)});
 test('Anomalia: quatro deslocados com timestamp igual',()=>{const l=createLot();equal(l.moved.length,4);assert(l.moved.every(id=>l.received.find(x=>x.id_registro===id).timestamp===l.timestamp));assert(new Set(l.received.map(x=>x.id_registro)).size===12)});
 for(const alg of ['bubble','merge','quick'])test(`Ordenação ${alg}: chave composta e integridade`,()=>{const l=createLot(),r=runSort(l.received,alg,compareBy('full'));assert(isSorted(r.items,compareBy('full')));assert(sameIds(l.received,r.items));equal(r.items.map(x=>x.id_registro),l.original.map(x=>x.id_registro))});
 for(const alg of ['bubble','merge','quick'])test(`Ordenação ${alg}: vazio, único, repetido e inverso`,()=>{const cmp=(a,b)=>a-b;equal(runSort([],alg,cmp).items,[]);equal(runSort([1],alg,cmp).items,[1]);equal(runSort([2,2,1,3,2],alg,cmp).items,[1,2,2,2,3]);equal(runSort([9,8,7,6,5],alg,cmp).items,[5,6,7,8,9])});
 test('F1: ordenar só por zona/seção não resolve o empate de IDs',()=>{const l=createLot(),inadequate=runSort(l.received,'merge',compareBy('zonaSecao')).items;assert(!isSorted(inadequate,compareBy('full')))});
 test('Ordenação: teste de carga com 1000 elementos',()=>{const list=Array.from({length:1000},(_,i)=>({zona:1000-i,secao:i,timestamp:'00:00',id_registro:`X${i}`}));for(const a of ['bubble','merge','quick'])assert(isSorted(runSort(list,a,compareBy('full')).items,compareBy('full')))});
 test('Custódia: ações inválidas não alteram estado',()=>{const before=custodyInitial(),bad=custodyTransition(before,'queueList');assert(!bad.ok);equal(before,custodyInitial())});
 test('Custódia: nenhum descarte de E1',()=>{const r=custodyTransition(custodyInitial(),'queueArchive');assert(!r.ok)});
 test('Custódia: sequência mínima BFS tem sete ações',()=>{const x=custodyShortest();equal(x.length,7);assert(x.visited>10)});
 test('Inspeção docente: resolve cadeia completa com 7 ações e estados intermediários',()=>{
  const trace=custodyInspectionTrace();assert(trace.ok);assert(trace.replayed);
  equal(trace.solution.length,7);equal(trace.steps.length,8);
  equal(trace.steps.slice(1).map(s=>[s.action,s.item]),[
   ['queueStack','E1'],['queueList','E2'],['queueArchive','E3'],
   ['queueList','E4'],['queueArchive','E5'],['stackList','E1'],['queueList','E6']
  ]);
  equal(trace.final.list,['E2','E4','E1','E6']);equal(trace.final.archive,['E3','E5']);
  equal(trace.final.queue,[]);equal(trace.final.stack,[]);
 });
 test('Custódia: execução e desfazer com pilha própria',()=>{const eng=new CustodyEngine();eng.move('queueStack');eng.undo();equal(eng.state,custodyInitial());equal(eng.actions,2)});
 test('Custódia: reexecutar histórico até vitória',()=>{const e=new CustodyEngine();for(const act of custodyShortest().path)assert(e.move(act).ok);assert(e.done);assert(replayCustody(e.history).ok);equal(e.state.list,TARGET)});
 test('Mapa: oito vértices, 12 conexões e bifurcações',()=>{const g=graph();equal(Object.keys(g.adj).length,8);equal(g.edges.length,12);assert(g.adj.A.length>=2)});
 test('Grafo: vértice isolado não produz sucessores',()=>{equal(routeNeighbors(routeStart(),{adj:{A:[]}}),[])});
 test('Grafo: arestas repetidas não corrompem busca de estados',()=>{const g={adj:{A:['B','B'],B:['A']}};const next=routeNeighbors(routeStart(),g);equal(next.length,2);equal(routeKey(next[0]),routeKey(next[1]))});
 test('Mapa: bloqueios E/G preservam estado',()=>{const st=routeStart();assert(!moveRoute(st,'E').ok);assert(!moveRoute(st,'B').error);const b=moveRoute(st,'B').state;assert(!moveRoute(b,'D').error);const d=moveRoute(b,'D').state;assert(!moveRoute(d,'G').ok);equal(st.pos,'A')});
 test('Mapa: posição igual, pistas diferentes são estados distintos',()=>{const a=routeStart(),b={...a,flags:1};assert(routeKey(a)!==routeKey(b))});
 test('Mapa: energia insuficiente rejeita movimento',()=>{const a={...routeStart(),energy:0};assert(!moveRoute(a,'B').ok)});
 test('Mapa: rota ótima manual tem 6 movimentos',()=>{const path=['A','C','E','H','D','G','F'];const r=replayRoute(path);assert(r.ok);equal(r.state.path.length-1,6);assert(routeWon(r.state))});
 test('Mapa: rota incompleta não conclui',()=>{const r=replayRoute(['A','B','H','F']);assert(!r.ok)});
 test('Busca BFS: caminho mínimo em 2 cenários',()=>{for(const scenario of ['base','expanded']){const r=solveRoute('bfs',scenario);assert(r.found);equal(r.cost,6);assert(r.treeHeight>=1);assert(r.seen>=r.expanded)}});
 test('Busca DFS recursiva: solução e exploração',()=>{for(const scenario of ['base','expanded']){const r=solveRoute('dfs',scenario);assert(r.found);assert(replayRoute(r.path,graph(scenario)).ok);assert(r.expanded>=1);assert(r.frontierMax>=1)}});
 test('DFS: poda por dominância evita ciclos improdutivos A-B-A-B',()=>{
  const baseline=solveRoute('dfs','base',12,false),pruned=solveRoute('dfs','base');
  assert(baseline.found && pruned.found);
  assert(replayRoute(pruned.path,graph('base')).ok);
  assert(pruned.dominated>0,'Poda não ocorreu');
  assert(pruned.expanded<baseline.expanded,'Poda não reduziu a exploração');
  assert(pruned.order.slice(0,4).join('')!=='ABAB','Voltas improdutivas persistiram');
 });
 test('DFS: poda mantém pistas/portas diferentes e não altera BFS',()=>{
  for(const mode of ['base','expanded']){
    const bfs=solveRoute('bfs',mode),dfs=solveRoute('dfs',mode);
    assert(bfs.found&&dfs.found);assert(replayRoute(dfs.path,graph(mode)).ok);
    equal(bfs.cost,6);equal(bfs.dominated,0);assert(dfs.dominated>0);
    const states=dfs.expandedStates.filter(x=>x.pos==='A');
    assert(new Set(states.map(x=>x.flags)).size>=2,'Voltas com novas pistas não preservadas');
  }
 });
 test('DFS: sem recurso suficiente, a poda não cria solução inexistente',()=>{
  for(const energy of [0,1,2,3,4,5])assert(!solveRoute('dfs','base',energy).found);
 });
 test('Busca: caso sem energia não encontra rota',()=>{assert(!solveRoute('bfs','base',2).found)});
 test('AVL: estados realmente repetidos versus coincidência de resumo',()=>{const sr=solveRoute('bfs');let state=routeStart(),states=[state];for(const to of sr.path.slice(1)){state=moveRoute(state,to).state;states.push(state)}const batch=makeIndexBatch({states},sr);const r=indexBatch(batch);assert(r.balanced);assert(r.duplicate>=1);assert(r.collisions>=1);let read=batch.find(x=>x.eventId==='AUD-G-READ'),other=batch.find(x=>x.eventId==='AUD-G-REORDER');equal(publicKey(read),publicKey(other));assert(indexKey(read)!==indexKey(other))});
 test('F4: relatório diferencia buscas, inserções, duplicidade e rotações',()=>{const sr=solveRoute('bfs');let state=routeStart(),states=[state];for(const to of sr.path.slice(1)){state=moveRoute(state,to).state;states.push(state)}const batch=makeIndexBatch({states},sr),r=indexBatch(batch);assert(r.actions.some(a=>a.found));assert(r.actions.some(a=>!a.found));assert(r.actions.some(a=>a.rotations.length));const report=avlInspectionReport(r.actions,r.tree);assert(report.includes('CHAVE ENCONTRADA'));assert(report.includes('CHAVE NÃO ENCONTRADA'));assert(report.includes('ANTES:'));assert(report.includes('ÁRVORE FINAL'));assert(report.includes('NULL'))});
 test('F4 automático não precisa inspecionar metadados',()=>{const sr=solveRoute('bfs');let state=routeStart(),states=[state];for(const to of sr.path.slice(1)){state=moveRoute(state,to).state;states.push(state)}const batch=makeIndexBatch({states},sr),r=indexBatch(batch);assert(r.balanced);assert(r.unique<r.total)});
 test('F4 manual revela autoria somente após inspeção explícita',()=>{const sr=solveRoute('bfs');let state=routeStart(),states=[state];for(const to of sr.path.slice(1)){state=moveRoute(state,to).state;states.push(state)}const batch=makeIndexBatch({states},sr),eng=new IndexingEngine(batch);assert(!eng.inspected);while(!eng.completed)eng.next();assert(!eng.inspected);const detail=eng.inspect();assert(detail.ok&&detail.authorship&&eng.inspected)});
 test('Auditoria integrada: ambos os finais dependem de F4 escolhida',()=>{
  const lot=createLot(),sorted=runSort(lot.received,'merge',compareBy('full'));
  const r1=makeRun(1,{algorithm:'merge',criterion:'full',outputIds:sorted.items.map(x=>x.id_registro),metrics:{comparisons:sorted.comparisons,moves:sorted.moves}});
  const engine=new CustodyEngine();custodyShortest().path.forEach(a=>engine.move(a));const r2=makeRun(2,{history:engine.history,metrics:{actions:engine.actions}});
  let st=routeStart(),states=[st];const path=solveRoute('bfs').path;for(const to of path.slice(1)){st=moveRoute(st,to).state;states.push(st)}const r3=makeRun(3,{path,states,metrics:{cost:path.length-1}});
  const records=makeIndexBatch(r3,solveRoute('bfs')),index=indexBatch(records);const m={processed:index.total,unique:index.unique,duplicates:index.duplicate,collisions:index.collisions,rotations:index.rotations,height:index.height};
  for(const mode of ['auto','manual']){const r4=makeRun(4,{sourceRouteRun:r3.run_id,mode,records,authorshipEvidence:mode==='manual',inspectedEvent:mode==='manual'?'AUD-G-REORDER':null,metrics:m});const selected=[r1,r2,r3,r4];assert(validateSelection(selected).ok);const stages=[0,1,2,3,4].map(i=>auditStage(i,selected));assert(stages.every(x=>x.ok),JSON.stringify(stages.filter(x=>!x.ok).map(x=>x.error)));const report=buildReport(selected,stages);equal(report.classification,mode==='manual'?'A':'B');assert(report.score>=0&&report.score<=100);equal(report.routeMinimum,6)}
 });
 test('Auditoria: F4 não pode depender de uma rota diferente da selecionada',()=>{const a=[1,2,3,4].map(i=>makeRun(i,{}));a[3].sourceRouteRun='ROTA-DIFERENTE';const r=validateSelection(a);assert(!r.ok);assert(r.error.includes('outra execução'))});
 test('Auditoria: execução incompatível é recusada',()=>{const runs=[1,2,3,4].map(i=>makeRun(i,{}));runs[1].seed=123;assert(!validateSelection(runs).ok)});
 test('Excluir F1: remove só a execução indicada e o parecer que a utilizava',()=>{
  const a=makeRun(1,{}),b=makeRun(1,{}),c=makeRun(2,{});
  const reports=[{runs:[a.run_id,c.run_id]},{runs:[b.run_id,c.run_id]}];
  const result=deleteRunAndDependents([a,b,c],reports,a.run_id);
  equal(result.removedRuns,1);equal(result.removedReports,1);
  assert(result.runs.some(r=>r.run_id===b.run_id));
  assert(result.reports[0].runs.includes(b.run_id));
 });
 test('Excluir F3: também remove F4 derivadas e pareceres afetados',()=>{
  const a=makeRun(3,{}),b=makeRun(3,{});
  const x=makeRun(4,{sourceRouteRun:a.run_id}),y=makeRun(4,{sourceRouteRun:b.run_id});
  const reports=[{runs:[a.run_id,x.run_id]},{runs:[b.run_id,y.run_id]}];
  const result=deleteRunAndDependents([a,b,x,y],reports,a.run_id);
  equal(result.removedRuns,2);equal(result.removedReports,1);
  assert(result.runs.some(r=>r.run_id===b.run_id));
  assert(result.runs.some(r=>r.run_id===y.run_id));
 });

 return {pass:tests.filter(x=>x.ok).length,total:tests.length,tests};
}
