/*---
description: jint RegExpTests::Issue506
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(/[^]?(:[rp][el]a[\w-]+)[^]/.test(':reagent-'), "true");

;__ce.end(undefined);
