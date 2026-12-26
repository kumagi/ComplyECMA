/*---
description: jint NegativeZeroPropertyKeyTests::IssueReproduction
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = new Uint8Array([7]);
checkEval([-0 in a, "0" in a, "-0" in a, Reflect.has(a, -0)].join(','), "true,true,false,true");

;__ce.end(undefined);
