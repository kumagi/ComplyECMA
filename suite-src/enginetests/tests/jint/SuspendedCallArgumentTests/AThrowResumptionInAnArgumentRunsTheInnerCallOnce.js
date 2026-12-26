/*---
description: jint SuspendedCallArgumentTests::AThrowResumptionInAnArgumentRunsTheInnerCallOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var o = { m(x) { log.push('m(' + x + ')'); return o; } };
var it = (function* () { try { o.m(1).m(yield 0).m(3); } catch (e) { log.push('caught ' + e); } })();
it.next();
it.throw('x');
checkEval(log.join(','), "m(1),caught x");

;__ce.end(undefined);
