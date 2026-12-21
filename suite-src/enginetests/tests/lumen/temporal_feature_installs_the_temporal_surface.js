/*---
description: lumen temporal_feature_installs_the_temporal_surface
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof Temporal
;
checkEval(typeof Date.prototype.toTemporalInstant, "function");

;__ce.end(undefined);
