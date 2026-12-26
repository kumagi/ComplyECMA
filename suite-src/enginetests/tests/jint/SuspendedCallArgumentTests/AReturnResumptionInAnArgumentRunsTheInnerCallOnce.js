/*---
description: jint SuspendedCallArgumentTests::AReturnResumptionInAnArgumentRunsTheInnerCallOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var o = { m(x) { log.push('m(' + x + ')'); return o; } };
var it = (function* () { try { o.m(1).m(yield 0).m(3); } finally { log.push('finally'); } })();
it.next();
var r = it.return(7);
checkEval(log.join(',') + ' ' + JSON.stringify(r), "m(1),finally {\"value\":7,\"done\":true}");

;__ce.end(undefined);
