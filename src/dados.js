/**
 * DADOS DO CENÁRIO — Verídia, 2042
 * Constantes, grafo, lote com seed e metadados originais.
 * Não há regras de interface neste arquivo.
 */
// PRNG determinístico; mesma seed gera a mesma sequência em todos os browsers.
export function rng(seed=2042){ let x=(Number(seed)>>>0)||1; return ()=>{ x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296; }; }
export function shuffled(items,seed){const out=items.slice(),rand=rng(seed);for(let i=out.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}

export const SEED=2042, LOT='LOTE-042', VERSION='1.0';
export const EVIDENCES=['E1','E2','E3','E4','E5','E6'];
export const TARGET=['E2','E4','E1','E6'];
export const ARCHIVE=['E3','E5'];
export const ROOMS={A:'Central de Auditoria', B:'Arquivo Norte',C:'Arquivo Sul',D:'Unidade Leste',E:'Arquivo Oeste',F:'Centro de Validação',G:'Nó de Reprocessamento',H:'Espelho de Integridade',I:'Relay Alfa',J:'Relay Beta'};
export const EDGE_BASE=[['A','B'],['A','C'],['B','D'],['B','H'],['C','E'],['C','H'],['D','H'],['D','G'],['E','G'],['E','H'],['G','F'],['H','F']];
export const EDGE_EXT=[...EDGE_BASE,['A','I'],['I','B'],['I','J'],['J','H'],['J','E']];
export function graph(mode='base'){let edges=mode==='expanded'?EDGE_EXT:EDGE_BASE; const adj=Object.fromEntries(Object.keys(ROOMS).filter(k=>mode==='expanded'||!['I','J'].includes(k)).map(k=>[k,[]])); for(const [a,b] of edges){adj[a].push(b);adj[b].push(a);}for(const vs of Object.values(adj))vs.sort();return {adj,edges};}
const ANOMALY='18:42:10';
/** Verifica IDs únicos e presentes, inclusive para dados carregados externamente. */
export function validateRecordIds(records) {
 if(!Array.isArray(records))return {ok:false,error:'Lote inválido.'};
 const seen=new Set();
 for(const item of records){
  const id=item?.id_registro;
  if(!id)return {ok:false,error:'Registro sem identificador.'};
  if(seen.has(id))return {ok:false,error:`Identificador repetido: ${id}.`};
  seen.add(id);
 }
 return {ok:true};
}
export function createLot(seed=SEED){
 const arr=[];const rand=rng(seed);
 for(let i=0;i<12;i++){
  const zone=Math.floor(i/4)+1,sec=(i>=4&&i<=7)?17:11+(i%4)*2;
  const stamp=(i>=4&&i<=7)?ANOMALY:`18:${String(30+Math.floor(i/4)*4+i%4).padStart(2,'0')}:${String(10+i).padStart(2,'0')}`;
  arr.push({id_registro:`VR-${String(i+1).padStart(4,'0')}`,zona:zone,secao:sec,opcao:21+Math.floor(rand()*4),timestamp:stamp,status:'PENDENTE',lote_id:LOT});
 }
 // O embaralhamento da falha atua em quatro posições contíguas; outros itens não se movem.
 const received=arr.map(r=>({...r}));const shift=1+Math.floor(rand()*3);
 for(let i=0;i<4;i++)received[4+i]={...arr[4+(i+shift)%4]};
 const manifest=arr.map(r=>r.id_registro);
 const moved=received.flatMap((r,i)=>r.id_registro!==manifest[i]?[r.id_registro]:[]);
 return {received,original:arr.map(r=>({...r})),manifest,moved,timestamp:ANOMALY,seed,lote_id:LOT};
}
export const F4_EVENTS={
 'AUD-G-READ': {evento_id:'AUD-G-READ',lote_id:LOT,no_origem:'G',tipo_operacao:'READ',agente_executor:'NODE-G-READER',horario_evento:'18:41:59',hash_referencia_original:'fict-7ac2b'},
 'AUD-G-REORDER': {evento_id:'AUD-G-REORDER',lote_id:LOT,no_origem:'G',tipo_operacao:'REORDER_BATCH',agente_executor:'VERA-AUDIT-01',horario_evento:'18:42:10',hash_referencia_original:'fict-8b91c'}
};

// ============================================================================
// HISTÓRICO PERSISTENTE — navegador (localStorage)
// ============================================================================
/**
 * Compatibilidade: mantemos a chave da v1.0 para preservar as execuções
 * de quem já jogou. Reiniciar/excluir será sempre uma ação explícita.
 * O armazenamento é local, independente de servidor ou conta GitHub.
 */
const KEY='urna-logica-v1';

/** Lê somente dados compatíveis com o lote e a versão atual. */
export function readHistory(){try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');if(d.version!==VERSION)return {runs:[],reports:[]};return {runs:Array.isArray(d.runs)?d.runs:[],reports:Array.isArray(d.reports)?d.reports:[]}}catch{return {runs:[],reports:[]}}}
/** Mantém últimas 75 execuções e 25 pareceres, evitando crescimento ilimitado. */
export function saveHistory(runs,reports){try{localStorage.setItem(KEY,JSON.stringify({version:VERSION,runs:runs.slice(-75),reports:reports.slice(-25)}));return true}catch{return false}}
/** Identifica uma tentativa concluída com data, fase e seed. */
export function makeRun(phase,data){return {run_id:`F${phase}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2,6).toUpperCase()}`,phase,lote_id:LOT,seed:SEED,version:VERSION,completedAt:new Date().toISOString(),status:'CONCLUIDA',...data}}
