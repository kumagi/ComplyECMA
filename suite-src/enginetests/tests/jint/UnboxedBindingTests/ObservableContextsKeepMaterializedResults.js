/*---
description: jint UnboxedBindingTests::ObservableContextsKeepMaterializedResults
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { var s = 1; var y = (s += 0.5); return y; } checkEval(f(), "1.5");

;__ce.end(undefined);
