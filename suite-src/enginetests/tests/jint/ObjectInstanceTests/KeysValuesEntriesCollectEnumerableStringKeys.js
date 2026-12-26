/*---
description: jint ObjectInstanceTests::KeysValuesEntriesCollectEnumerableStringKeys
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = { a: 1, b: 2 };
checkEval(JSON.stringify([Object.keys(o), Object.values(o), Object.entries(o)]), "[[\"a\",\"b\"],[1,2],[[\"a\",1],[\"b\",2]]]");

;__ce.end(undefined);
