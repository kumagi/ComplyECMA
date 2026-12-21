/*---
description: lumen tests::host_262
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof $262
;
checkEval($262.global === globalThis, "true");
checkEval($262.evalScript('1+2'), "3");
checkEval(typeof $262.gc, "function");

;__ce.end(undefined);
