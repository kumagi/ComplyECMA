/*---
description: jint TemporalNowTests::CarriesTheNamespaceToStringTag
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.Now[Symbol.toStringTag] + '/' + Object.prototype.toString.call(Temporal.Now), "Temporal.Now/[object Temporal.Now]");

;__ce.end(undefined);
