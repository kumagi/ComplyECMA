/*---
description: lumen tests::jit_inlined_equality_return_threads_into_caller_condition
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function isOne() { return this.x == 1; }
             function choose(o) { if (o.isOne()) return 7; return 3; }
             var a = { x: 1, isOne: isOne };
             var b = { x: '1', isOne: isOne };
             var c = { x: 2, isOne: isOne };
             var sum = 0;
             for (var i = 0; i < 600; i++) sum += choose(i % 3 === 0 ? a : i % 3 === 1 ? b : c);
             checkEval(sum, "3400");

;__ce.end(undefined);
