/*---
description: lumen tests::date_to_temporal_instant
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Date(0).toTemporalInstant().epochMilliseconds
;
checkEval(new Date(1000).toTemporalInstant().epochMilliseconds, "1000");
try{new Date(NaN).toTemporalInstant();'no'}catch(e){e.constructor.name}
;
checkEval((0, eval)("try{Date.prototype.toTemporalInstant.call({});'no'}catch(e){e.constructor.name}"), "TypeError");

;__ce.end(undefined);
