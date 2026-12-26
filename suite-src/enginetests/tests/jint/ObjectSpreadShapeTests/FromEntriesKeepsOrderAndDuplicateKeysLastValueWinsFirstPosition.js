/*---
description: jint ObjectSpreadShapeTests::FromEntriesKeepsOrderAndDuplicateKeysLastValueWinsFirstPosition
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.keys(Object.fromEntries([['x', 1], ['y', 2], ['z', 3]])).join()
;
checkEval(JSON.stringify(Object.fromEntries([['a', 1], ['b', 2], ['a', 3]])), "{\"a\":3,\"b\":2}");

;__ce.end(undefined);
