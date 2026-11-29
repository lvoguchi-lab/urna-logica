// Simulação end-to-end dos eventos de interface, sem necessidade de navegador.
const data=new Map();globalThis.localStorage={getItem:key=>data.get(key)||null,setItem:(key,value)=>data.set(key,value)};
const handlers={};const el={innerHTML:'',addEventListener:(event,handler)=>{handlers[event]=handler}};
globalThis.document={getElementById:()=>el};
globalThis.window={confirm:()=>true,print:()=>{}};
await import('../src/jogo.js');
function click(action,more={}){let dataset={action,...more},b={dataset,disabled:false};handlers.click({target:{closest:selector=>b}})}
function nav(target){click('nav',{target})}
function assertText(text){if(!el.innerHTML.includes(text))throw Error('Texto de interface ausente: '+text)}
nav('inspection');assertText('Guia de inspeção docente');for(const mod of ['sort','structures','graph','avl','integration'])click('inspect-run',{module:mod});assertText('Parecer simulado: Final B');assertText('FASE 2 — SOLUÇÃO DO ENIGMA DE CUSTÓDIA');assertText('PASSO 7');assertText('DESAFIO CONCLUÍDO: SIM');assertText('E2 → E4 → E1 → E6');console.log('PASS: inspeção docente resolve a custódia e não apenas operações isoladas');nav('menu');nav('phase1');click('f1-run');assertText('Anomalia temporal');
nav('phase2');for(const move of ['queueStack','queueList','queueArchive','queueList','queueArchive','stackList','queueList'])click('f2-move',{move});assertText('Cadeia reconstruída');
nav('phase3');for(const to of ['C','E','H','D','G','F'])click('f3-move',{to});assertText('Rota válida reconstruída');
nav('phase4');click('f4-choose',{mode:'auto'});click('f4-auto');assertText('Relatório detalhado: buscas');assertText('Metadados originais não examinados');
nav('phase5');click('f5-start');for(let i=0;i<6;i++)click('f5-step');assertText('CLASSIFICAÇÃO B');assertText('FIM DE JOGO · FINAL B');assertText('Investigação concluída');console.log('PASS: percurso completo Final B');
nav('phase4');click('reset');click('f4-choose',{mode:'manual'});
for(let i=0;i<18;i++)click('f4-next');click('f4-inspect');assertText('VERA-AUDIT-01');click('f4-finish');
nav('phase5');click('f5-new');click('f5-start');for(let i=0;i<6;i++)click('f5-step');assertText('CLASSIFICAÇÃO A');assertText('FIM DE JOGO · FINAL A');console.log('PASS: percurso completo Final A');
nav('history');assertText('Pareceres emitidos');assertText('Excluir');console.log('PASS: histórico, runs e relatórios');
nav('solver');click('solver-run');assertText('Solução encontrada');console.log('PASS: modo solver');
nav('help');assertText('Instruções');console.log('PASS: instruções');
console.log('Todos os testes de fluxo simulados passaram.');

// Cenário de gerenciamento: exclusão individual, exclusão em cascata e reset.
const KEY='urna-logica-v1';
const snapshot=()=>JSON.parse(data.get(KEY));
function ensure(condition,message){if(!condition)throw Error(message)}
nav('history');
let saved=snapshot();ensure(saved.reports.length===2,'Deveria haver dois pareceres');
const firstReport=saved.reports[0].report_id;
click('delete-report',{report:firstReport});
ensure(snapshot().reports.length===1,'Excluir parecer preserva outros pareceres');
ensure(snapshot().runs.length===saved.runs.length,'Excluir parecer deve preservar runs');
console.log('PASS: exclusão individual de parecer');
// Escolher a rota da F3: a F4 gerada a partir dela também deve desaparecer.
const route=snapshot().runs.find(run=>run.phase===3);
ensure(!!route,'Run de rota não encontrada');
const before=snapshot();
click('delete-run',{run:route.run_id});
const after=snapshot();
ensure(after.runs.every(run=>run.run_id!==route.run_id),'Run de rota ainda presente');
ensure(after.runs.every(run=>run.phase!==4||run.sourceRouteRun!==route.run_id),'Run F4 dependente ainda presente');
ensure(after.reports.length===0,'Parecer dependente ainda presente');
console.log('PASS: exclusão de rota em cascata');
click('reset-game');
ensure(snapshot().runs.length===0&&snapshot().reports.length===0,'Reinício não limpou histórico');
assertText('Uma trilha fragmentada');
assertText('Investigação reiniciada');
nav('menu');assertText('Iniciar');
console.log('PASS: reinício completo com recomeço da narrativa');
