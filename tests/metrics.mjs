import {createLot,SEED,graph} from '../src/dados.js';
import {runSort,compareBy,benchmarkSorts,AVLTree,printBinaryTree} from '../src/algoritmos.js';
import {solveRoute,custodyShortest,indexBatch,makeIndexBatch,moveRoute,routeStart} from '../src/regras.js';
const lot=createLot(SEED),sorts=['bubble','merge','quick'].map(a=>{const r=runSort(lot.received,a,compareBy('full'));return {algorithm:a,comparisons:r.comparisons,moves:r.moves,count:r.items.length}});
const solver=['base','expanded'].flatMap(mode=>['bfs','dfs'].map(alg=>{const r=solveRoute(alg,mode);return {mode,algorithm:alg,path:r.path,cost:r.cost,expanded:r.expanded,duplicates:r.duplicates,dominated:r.dominated,frontierMax:r.frontierMax,rotations:r.rotations,treeHeight:r.treeHeight}}));
let state=routeStart();const states=[state],path=solveRoute('bfs','base').path;for(const t of path.slice(1)){state=moveRoute(state,t).state;states.push(state)}
const batch=makeIndexBatch({states},solveRoute('bfs')),indexed=indexBatch(batch);
console.log(JSON.stringify({seed:SEED,records:lot.received.length,moved:lot.moved.length,sorts,custody:custodyShortest().length,graph:{nodes:Object.keys(graph().adj).length,edges:graph().edges.length},solver,avl:{total:indexed.total,unique:indexed.unique,duplicates:indexed.duplicate,collisions:indexed.collisions,rotations:indexed.rotations,height:indexed.height,balanced:indexed.balanced,rotationSamples:indexed.actions.filter(x=>x.rotations.length).slice(0,1).map(x=>({uid:x.uid,before:x.before,after:x.after,rotations:x.rotations}))}},null,2));
