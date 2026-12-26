/*---
description: jint ObjectInstanceTests::KeysValuesEntriesFilterNonEnumerableAndSymbolKeys
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = { a: 1 };
Object.defineProperty(o, 'hidden', { value: 2, enumerable: false });
o[Symbol('s')] = 3;
o.b = 4;
checkEval(JSON.stringify([Object.keys(o), Object.values(o), Object.entries(o).length]), "[[\"a\",\"b\"],[1,4],2]");

;__ce.end(undefined);
