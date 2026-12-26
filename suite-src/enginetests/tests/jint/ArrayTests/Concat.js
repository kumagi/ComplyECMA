/*---
description: jint ArrayTests::Concat
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            // Array.prototype.concat -> Get -> [[Get]]
            var get = [];
            var arr = [1];
            arr.constructor = void undefined;
            var p = new Proxy(arr, { get: function(o, k) { get.push(k); return o[k]; }});
            Array.prototype.concat.call(p,p);
;
checkEval(get[0], "constructor");
checkEval(get[1] === Symbol.isConcatSpreadable, "true");
checkEval(get[2], "length");
checkEval(get[3], "0");
checkEval(get[4] === get[1] && get[5] === get[2] && get[6] === get[3], "true");
checkEval(get.length, "7");

;__ce.end(undefined);
