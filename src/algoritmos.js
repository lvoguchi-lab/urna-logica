/**
 * ALGORITMOS E ESTRUTURAS DE DADOS — conteúdo da disciplina.
 *
 * Classes implementadas aqui: pilha, fila, lista ligada e árvore AVL.
 * Algoritmos: Bubble Sort, Merge Sort, Quick Sort, BFS e DFS recursiva.
 *
 * As funções deste arquivo não acessam HTML nem as regras específicas
 * de Verídia. Assim, podem ser demonstradas e testadas separadamente.
 */
import {rng} from './dados.js';

// ============================================================================
// 1. PILHA (LIFO: último a entrar é o primeiro a sair)
// ============================================================================
export class Stack {
  #items = [];

  constructor(items = []) {
    for (const item of items) this.push(item);
  }

  push(item) { return this.#items.push(item); }
  pop() { return this.#items.pop(); }        // undefined quando vazia
  peek() { return this.#items.at(-1); }    // consulta sem remover
  isEmpty() { return this.#items.length === 0; }
  get size() { return this.#items.length; }
  toArray() { return [...this.#items]; }
}

// ============================================================================
// 2. FILA (FIFO: primeiro a entrar é o primeiro a sair)
// ============================================================================
/**
 * Usamos um índice para o primeiro elemento, evitando Array.shift(),
 * que deslocaria todos os demais itens da lista.
 * enqueue e dequeue têm custo amortizado O(1).
 */
export class Queue {
  #items = [];
  #head = 0;

  constructor(items = []) {
    for (const item of items) this.enqueue(item);
  }

  enqueue(item) {
    this.#items.push(item);
    return this.size;
  }

  dequeue() {
    if (this.isEmpty()) return undefined;
    const value = this.#items[this.#head++];

    // Compactação ocasional para não manter indefinidamente as posições antigas.
    if (this.#head > 32 && this.#head * 2 >= this.#items.length) {
      this.#items = this.#items.slice(this.#head);
      this.#head = 0;
    }
    return value;
  }

  front() { return this.#items[this.#head]; }
  peek() { return this.front(); }
  isEmpty() { return this.size === 0; }
  get size() { return this.#items.length - this.#head; }
  toArray() { return this.#items.slice(this.#head); }
}

// ============================================================================
// 3. LISTA SIMPLESMENTE LIGADA
// ============================================================================
/** Cada nó conhece seu valor e o próximo nó; não existe índice interno. */
class ListNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

export class LinkedList {
  constructor(values = []) {
    this.head = null;
    this.tail = null;
    this.length = 0;
    for (const value of values) this.insertEnd(value);
  }

  insertStart(value) {
    const node = new ListNode(value);
    node.next = this.head;
    this.head = node;
    if (!this.tail) this.tail = node;
    this.length++;
    return node;
  }

  insertEnd(value) {
    const node = new ListNode(value);
    if (this.tail) this.tail.next = node;
    else this.head = node;
    this.tail = node;
    this.length++;
    return node;
  }

  /** Insere na posição [0, length]. Precisa percorrer até a posição anterior. */
  insertAt(index, value) {
    if (index < 0 || index > this.length) throw Error('Índice inválido');
    if (index === 0) return this.insertStart(value);
    if (index === this.length) return this.insertEnd(value);
    let previous = this.head;
    for (let i = 1; i < index; i++) previous = previous.next;
    const node = new ListNode(value);
    node.next = previous.next;
    previous.next = node;
    this.length++;
    return node;
  }

  removeStart() {
    if (!this.head) return undefined;
    const value = this.head.value;
    this.head = this.head.next;
    if (!this.head) this.tail = null;
    this.length--;
    return value;
  }

  removeEnd() {
    if (!this.head) return undefined;
    if (this.head === this.tail) return this.removeStart();
    let previous = this.head;
    while (previous.next !== this.tail) previous = previous.next;
    const value = this.tail.value;
    previous.next = null;
    this.tail = previous;
    this.length--;
    return value;
  }

  removeAt(index) {
    if (index < 0 || index >= this.length) return undefined;
    if (index === 0) return this.removeStart();
    if (index === this.length - 1) return this.removeEnd();
    let previous = this.head;
    for (let i = 1; i < index; i++) previous = previous.next;
    const value = previous.next.value;
    previous.next = previous.next.next;
    this.length--;
    return value;
  }

  find(value) {
    let node = this.head;
    let index = 0;
    while (node) {
      if (node.value === value) return index;
      node = node.next;
      index++;
    }
    return -1;
  }

  get first() { return this.head?.value; }
  get last() { return this.tail?.value; }

  *[Symbol.iterator]() {
    let node = this.head;
    while (node) {
      yield node.value;
      node = node.next;
    }
  }

  toArray() { return [...this]; }
}

// ============================================================================
// 4. ÁRVORE AVL (árvore binária de busca auto-balanceada)
// ============================================================================
class AVLNode {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

export class AVLTree {
  constructor(compare = (a, b) => a < b ? -1 : a > b ? 1 : 0) {
    this.root = null;
    this.compare = compare;
    this.size = 0;
    this.rotations = 0;
    this.rotationLog = [];
    this.lastInsertDuplicate = false;
  }

  height(node) { return node?.height || 0; }
  // FB = altura da subárvore esquerda - altura da direita.
  factor(node) { return node ? this.height(node.left) - this.height(node.right) : 0; }
  update(node) { node.height = 1 + Math.max(this.height(node.left), this.height(node.right)); }

  /** Rotação simples à direita, quando a subárvore esquerda ficou alta. */
  rotateRight(y) {
    const x = y.left;
    const temp = x.right;
    x.right = y;
    y.left = temp;
    this.update(y);
    this.update(x);
    this.rotations++;
    this.rotationLog.push({type: 'direita', pivot: y.key});
    return x;
  }

  /** Rotação simples à esquerda, simétrica à anterior. */
  rotateLeft(x) {
    const y = x.right;
    const temp = y.left;
    y.left = x;
    x.right = temp;
    this.update(x);
    this.update(y);
    this.rotations++;
    this.rotationLog.push({type: 'esquerda', pivot: x.key});
    return y;
  }

  insert(key, value = key) {
    this.lastInsertDuplicate = false;
    this.root = this.#insert(this.root, key, value);
    return !this.lastInsertDuplicate;
  }

  /** Inserção recursiva. As alturas são corrigidas de baixo para cima. */
  #insert(node, key, value) {
    if (!node) {
      this.size++;
      return new AVLNode(key, value);
    }
    const result = this.compare(key, node.key);
    if (result === 0) {
      this.lastInsertDuplicate = true;
      return node;                       // duplicidade: não sobrescrever
    }
    if (result < 0) node.left = this.#insert(node.left, key, value);
    else node.right = this.#insert(node.right, key, value);

    this.update(node);
    const balance = this.factor(node);

    // LL e LR: caso LR exige esquerda no filho antes de direita no pai.
    if (balance > 1) {
      if (this.compare(key, node.left.key) > 0) node.left = this.rotateLeft(node.left);
      return this.rotateRight(node);
    }
    // RR e RL: caso RL exige direita no filho antes de esquerda no pai.
    if (balance < -1) {
      if (this.compare(key, node.right.key) < 0) node.right = this.rotateRight(node.right);
      return this.rotateLeft(node);
    }
    return node;
  }

  /** Busca binária: O(log n) na AVL balanceada. */
  search(key) {
    let node = this.root;
    while (node) {
      const result = this.compare(key, node.key);
      if (result === 0) return node.value;
      node = result < 0 ? node.left : node.right;
    }
    return undefined;
  }

  /** Pesquisa com rastro para a inspeção: serve tanto para chave encontrada
   * (duplicata) quanto para chave inexistente (inserção necessária). */
  searchTrace(key) {
    const visited = [];
    let node = this.root;
    while (node) {
      visited.push(node.key);
      const comparison = this.compare(key, node.key);
      if (comparison === 0) return {found: true, value: node.value, visited};
      node = comparison < 0 ? node.left : node.right;
    }
    return {found: false, value: undefined, visited};
  }

  has(key) { return this.search(key) !== undefined; }
  get heightTotal() { return this.height(this.root); }

  /** Percurso em ordem: verifica indiretamente o critério da árvore de busca. */
  toArray() {
    const nodes = [];
    function walk(node, depth = 0) {
      if (!node) return;
      walk(node.left, depth + 1);
      nodes.push({key: node.key, depth, height: node.height,
        balance: (node.left?.height || 0) - (node.right?.height || 0)});
      walk(node.right, depth + 1);
    }
    walk(this.root);
    return nodes;
  }

  /** Validação independente da altura armazenada, da ordem e de |FB| <= 1. */
  validate() {
    const check = (node, min, max) => {
      if (!node) return {ok: true, h: 0, n: 0};
      if (min !== null && this.compare(node.key, min) <= 0) return {ok: false, h: 0, n: 0};
      if (max !== null && this.compare(node.key, max) >= 0) return {ok: false, h: 0, n: 0};
      const left = check(node.left, min, node.key);
      const right = check(node.right, node.key, max);
      const h = 1 + Math.max(left.h, right.h);
      return {ok: left.ok && right.ok && Math.abs(left.h - right.h) <= 1 && node.height === h,
        h, n: left.n + right.n + 1};
    };
    const result = check(this.root, null, null);
    return result.ok && result.n === this.size;
  }
}

/**
 * Impressão binária: aula 07, páginas 46-47.
 * A árvore aparece "deitada". Percorre direita → raiz → esquerda,
 * com indentação por nível e NULL para filhos ausentes.
 * A chave integral (em vez da posição do jogador) é indispensável
 * para compreender por que dois estados aparentemente iguais diferem.
 */
export function printBinaryTree(treeOrNode, indent = '    ') {
  const root = treeOrNode?.root !== undefined ? treeOrNode.root : treeOrNode;
  const lines = [];
  function visit(node, depth) {
    if (!node) {
      lines.push(indent.repeat(depth) + 'NULL');
      return;
    }
    visit(node.right, depth + 1);
    lines.push(indent.repeat(depth) + node.key);
    visit(node.left, depth + 1);
  }
  visit(root || null, 0);
  return lines.join('\n');
}

// ============================================================================
// 5. ALGORITMOS DE ORDENAÇÃO
// ============================================================================
const now = () => globalThis.performance?.now?.() ?? Date.now();

/** Comparação lexicográfica de uma chave composta (zona, seção, horário, ID). */
export function compareBy(criterion = 'full') {
  const criteria = {
    zona: ['zona'], horario: ['timestamp'], zonaSecao: ['zona', 'secao'],
    full: ['zona', 'secao', 'timestamp', 'id_registro']
  };
  const keys = criteria[criterion] || criteria.full;
  return (a, b) => {
    for (const key of keys) {
      if (a[key] < b[key]) return -1;
      if (a[key] > b[key]) return 1;
    }
    return 0;
  };
}

/**
 * As três ordenações recebem exatamente a mesma entrada e o mesmo comparador.
 * O array original NÃO é alterado. Contamos comparações e movimentações.
 * A convenção de contagem de movimentações está documentada no código.
 */
export function runSort(items, algorithm = 'merge', cmp = compareBy()) {
  const a = [...items];
  let comparisons = 0;
  let moves = 0;
  const compare = (x, y) => { comparisons++; return cmp(x, y); };
  const started = now();

  if (algorithm === 'bubble') {
    // Bubble: compara vizinhos; cada troca conta duas escritas no vetor.
    for (let i = 0; i < a.length; i++) {
      let swapped = false;
      for (let j = 0; j < a.length - i - 1; j++) {
        if (compare(a[j], a[j + 1]) > 0) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          moves += 2;
          swapped = true;
        }
      }
      if (!swapped) break;               // já está ordenado
    }
  } else if (algorithm === 'merge') {
    // Merge: divide em duas metades e intercala listas ordenadas.
    const sort = (lo, hi) => {
      if (hi - lo <= 1) return;           // caso-base da recursão
      const middle = Math.floor((lo + hi) / 2);
      sort(lo, middle);
      sort(middle, hi);
      const merged = [];
      let i = lo, j = middle;
      while (i < middle && j < hi) {
        merged.push(compare(a[i], a[j]) <= 0 ? a[i++] : a[j++]);
        moves++;
      }
      while (i < middle) { merged.push(a[i++]); moves++; }
      while (j < hi) { merged.push(a[j++]); moves++; }
      for (let k = 0; k < merged.length; k++) {
        a[lo + k] = merged[k];
        moves++;
      }
    };
    sort(0, a.length);
  } else if (algorithm === 'quick') {
    // Quick: usa o último elemento como pivô, particiona e ordena recursivamente.
    const sort = (left, right) => {
      if (left >= right) return;
      const pivot = a[right];
      let i = left;
      for (let j = left; j < right; j++) {
        if (compare(a[j], pivot) <= 0) {
          if (i !== j) {
            [a[i], a[j]] = [a[j], a[i]];
            moves += 2;
          }
          i++;
        }
      }
      if (i !== right) {
        [a[i], a[right]] = [a[right], a[i]];
        moves += 2;
      }
      sort(left, i - 1);
      sort(i + 1, right);
    };
    sort(0, a.length - 1);
  } else {
    throw Error('Algoritmo de ordenação desconhecido');
  }

  return {items: a, algorithm, comparisons, moves, durationMs: now() - started};
}

/** Verifica integridade de multiconjunto (mesmos IDs, sem perda/duplicação). */
export function sameIds(a, b) {
  if (a.length !== b.length) return false;
  const ids = a.map(v => v.id_registro).sort();
  const other = b.map(v => v.id_registro).sort();
  return ids.every((id, i) => id === other[i]);
}

export function isSorted(items, compare) {
  for (let i = 1; i < items.length; i++) {
    if (compare(items[i - 1], items[i]) > 0) return false;
  }
  return true;
}

// ============================================================================
// 6. BUSCA EM GRAFOS / ESPAÇO DE ESTADOS: BFS E DFS
// ============================================================================
/**
 * Busca independente do mapa de Verídia: recebemos funções para gerar vizinhos,
 * reconhecer o objetivo e representar uma chave única de estado.
 *
 * BFS: usa fila (menor número de transições, quando o custo é unitário).
 * DFS: usa recursão e pilha explícita para medir a profundidade.
 * Visitados: AVL implementada na seção 4.
 * Poda por dominância na DFS (opcional): se dois estados estão na mesma
 * posição e têm as mesmas pistas/portas, o estado com mais energia domina
 * o de menor energia. Assim, voltar A → B → A sem coletar nova pista não
 * gera exploração redundante, embora as chaves integrais ainda sejam distintas.
 * A poda somente é válida quando o recurso não aumenta espontaneamente,
 * cada transição tem custo não negativo e o futuro depende apenas do estado.
 */
export function exploreStates({algorithm = 'bfs', mode = 'base', start,
  neighbors, isGoal, key, exhausted, dominanceKey, dominanceResource}) {
  const visited = new AVLTree();
  const order = [], edges = [], expandedStates = [];
  let expanded = 0, duplicates = 0, dominated = 0, frontierMax = 1, winner = null;
  const bestResource = new Map(); // índice de dominância, independente da AVL

  const mark = (state, parent) => {
    const stateKey = key(state);
    if (visited.has(stateKey)) { duplicates++; return false; }
    visited.insert(stateKey, true);
    order.push(state.pos);
    expandedStates.push({...state});
    if (parent) edges.push({from: parent, to: stateKey});
    return true;
  };

  const started = now();
  if (algorithm === 'bfs') {
    const queue = new Queue([{state: start}]);
    mark(start, null);
    while (!queue.isEmpty()) {
      frontierMax = Math.max(frontierMax, queue.size);
      const {state} = queue.dequeue();
      expanded++;
      if (isGoal(state)) { winner = state; break; }
      for (const next of neighbors(state)) {
        if (!mark(next, key(state))) continue;
        queue.enqueue({state: next});
      }
    }
  } else if (algorithm === 'dfs') {
    const stack = new Stack();
    const dfs = (state, parent) => {
      // Duplicatas exatas são detectadas na AVL pela chave integral.
      if (visited.has(key(state))) { duplicates++; return false; }
      // Estados dominados podem ter chaves diferentes (ex.: energia menor).
      // Essa otimização não é usada na BFS, que preserva a ordem por camadas.
      if (dominanceKey && dominanceResource) {
        const signature = dominanceKey(state);
        const resource = dominanceResource(state);
        const previous = bestResource.get(signature);
        if (previous !== undefined && previous >= resource) {
          dominated++;
          return false;
        }
        bestResource.set(signature, resource);
      }
      if (!mark(state, parent)) return false; // caso-base de repetição

      stack.push(state);
      frontierMax = Math.max(frontierMax, stack.size);
      expanded++;
      if (isGoal(state)) {                  // objetivo: caso-base 2
        winner = state;
        stack.pop();
        return true;
      }
      if (exhausted?.(state)) {             // sem energia: caso-base 3
        stack.pop();
        return false;
      }
      for (const next of neighbors(state)) {
        if (dfs(next, key(state))) {
          stack.pop();
          return true;
        }
      }
      stack.pop();
      return false;
    };
    dfs(start, null);
  } else {
    throw Error('Busca desconhecida');
  }

  return {
    algorithm, mode, found: !!winner,
    path: winner?.path ?? [],
    cost: winner ? winner.path.length - 1 : null,
    expanded, seen: visited.size, duplicates, dominated, frontierMax,
    treeHeight: visited.heightTotal, rotations: visited.rotations,
    order, tree: edges, expandedStates, durationMs: now() - started
  };
}

// ============================================================================
// 7. MEDIÇÃO REPRODUZÍVEL EM TAMANHOS DIFERENTES
// ============================================================================
export function benchmarkSorts(sizes = [12, 100, 1000], repeats = 3, seed = 2042) {
  const results = [];
  for (const size of sizes) {
    const random = rng(seed + size);
    const items = Array.from({length: size}, (_, i) => ({
      id_registro: `B-${String(i).padStart(5, '0')}`,
      zona: 1 + Math.floor(random() * 50),
      secao: 1 + Math.floor(random() * 1000),
      timestamp: `18:${String(Math.floor(random() * 60)).padStart(2, '0')}:${String(Math.floor(random() * 60)).padStart(2, '0')}`
    }));
    for (const algorithm of ['bubble', 'merge', 'quick']) {
      const runs = Array.from({length: repeats}, () => runSort(items, algorithm, compareBy('full')));
      results.push({
        size, algorithm, repeats,
        comparisons: runs[0].comparisons,
        moves: runs[0].moves,
        averageMs: runs.reduce((sum, run) => sum + run.durationMs, 0) / runs.length
      });
    }
  }
  return results;
}
