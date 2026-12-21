/*---
description: lumen tests::jit_seeded_numeric_name_cache_reads_live_mutations
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var HOT_NUMBER = 11;
             function readHot() { return HOT_NUMBER; }
             function outer() { return readHot() + 1; }
             var before;
             for (var i = 0; i < 400; i++) before = outer();
             HOT_NUMBER = 40;
             checkEval(before + ':' + outer(), "12:41");

;__ce.end(undefined);
