/*---
description: lumen interpreter::gc_tests::repeated_collection_reuses_scratch_without_changing_lifetimes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var kept={}; kept.self=kept; var doomed={}; doomed.self=doomed;
;
checkEval(doomed=null, "null");
checkEval(kept.self === kept, "true");

;__ce.end(undefined);
