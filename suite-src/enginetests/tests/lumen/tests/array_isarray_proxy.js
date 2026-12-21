/*---
description: lumen tests::array_isarray_proxy
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Array.isArray(new Proxy([],{}))
;
checkEval(Array.isArray(new Proxy(new Proxy([],{}),{})), "true");
checkEval(Array.isArray(new Proxy({},{})), "false");
checkEval(Array.isArray([]), "true");
checkEval(Array.isArray({}), "false");

;__ce.end(undefined);
