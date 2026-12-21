/*---
description: lumen trailing_comma_after_object_spread_is_only_valid_in_literals
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = {a:1}; ({...r,}).a
;
var r; ({...r} = {a:1}); checkEval(r.a, "1");

;__ce.end(undefined);
