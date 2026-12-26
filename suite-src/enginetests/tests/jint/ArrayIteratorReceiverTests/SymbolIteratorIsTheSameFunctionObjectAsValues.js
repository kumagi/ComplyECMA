/*---
description: jint ArrayIteratorReceiverTests::SymbolIteratorIsTheSameFunctionObjectAsValues
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Array.prototype[Symbol.iterator] === Array.prototype.values
;
checkEval([...{[Symbol.iterator]: Array.prototype[Symbol.iterator], length: 2, 0: 'a', 1: 'b'}].join(','), "a,b");

;__ce.end(undefined);
