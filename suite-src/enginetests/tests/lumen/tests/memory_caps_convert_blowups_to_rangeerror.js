/*---
description: lumen tests::memory_caps_convert_blowups_to_rangeerror
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=[1,2,3]; a.length = 1e9; a.length = 1; checkEval(a.length, "1");

;__ce.end(undefined);
