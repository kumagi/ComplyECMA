/*---
description: lumen function_bodies_allow_in_inside_for_initializers
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
for (var f = function (e) { return 'x' in e; };;) { f({x:1}); break; }
;
checkEval((0, eval)("for (let f = e => { return 'x' in e; };;) { f({}); break; }"), "false");

;__ce.end(undefined);
