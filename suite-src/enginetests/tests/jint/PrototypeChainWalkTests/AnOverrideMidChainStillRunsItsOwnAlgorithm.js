/*---
description: jint PrototypeChainWalkTests::AnOverrideMidChainStillRunsItsOwnAlgorithm
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var mid = new Proxy({}, {
  get: function (target, key, receiver) { log.push('get:' + key); return key === 'viaTrap' ? 'trapped' : undefined; },
  set: function (target, key, value, receiver) { log.push('set:' + key); return true; },
  has: function (target, key) { log.push('has:' + key); return key === 'present'; }
});
var leaf = Object.create(Object.create(mid));

var read = leaf.viaTrap;
leaf.written = 1;
var has = ('present' in leaf) + '/' + ('absent' in leaf);

// read through Object.prototype, not through leaf: a get trap answers for every name on the
// chain, hasOwnProperty included, and asking leaf for it would only log the trap again
checkEval(read + '|' + has + '|' + Object.prototype.hasOwnProperty.call(leaf, 'written') + '|' + log.join(','), "trapped|true/false|false|get:viaTrap,set:written,has:present,has:absent");

;__ce.end(undefined);
