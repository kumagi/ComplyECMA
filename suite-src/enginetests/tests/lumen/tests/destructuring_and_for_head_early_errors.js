/*---
description: lumen tests::destructuring_and_for_head_early_errors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[...[1, 2],].join(',')
;
checkEval([...[1], 3].join(','), "1,3");
var out = []; for (var k in ({a: 1}, {b: 2})) out.push(k); checkEval(out.join(','), "b");
var eval2; [eval2] = [3]; checkEval(String(eval2), "3");

;__ce.end(undefined);
