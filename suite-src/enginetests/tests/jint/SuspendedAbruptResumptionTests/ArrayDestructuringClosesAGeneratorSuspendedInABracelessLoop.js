/*---
description: jint SuspendedAbruptResumptionTests::ArrayDestructuringClosesAGeneratorSuspendedInABracelessLoop
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
function* gen() { var i = 0; try { while (true) yield i++; } finally { log.push('closed at ' + i); } }
var [a, b] = gen();
checkEval(a + ',' + b + ' | ' + log.join(', '), "0,1 | closed at 2");

;__ce.end(undefined);
