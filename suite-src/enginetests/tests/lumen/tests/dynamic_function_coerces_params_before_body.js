/*---
description: lumen tests::dynamic_function_coerces_params_before_body
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var order = [];
             var p = { toString() { order.push('p'); return 'a'; } };
             var body = { toString() { order.push('b'); return 'return a;'; } };
             new Function(p, body); checkEval(order.join(','), "p,b");

;__ce.end(undefined);
