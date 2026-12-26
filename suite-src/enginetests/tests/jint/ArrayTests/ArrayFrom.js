/*---
description: jint ArrayTests::ArrayFrom
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            // Array.from -> Get -> [[Get]]
            var get = [];
            var p = new Proxy({length: 2, 0: '', 1: ''}, { get: function(o, k) { get.push(k); return o[k]; }});
            Array.from(p);
;
checkEval(get[0] === Symbol.iterator, "true");
checkEval(get.slice(1) + '', "length,0,1");

;__ce.end(undefined);
