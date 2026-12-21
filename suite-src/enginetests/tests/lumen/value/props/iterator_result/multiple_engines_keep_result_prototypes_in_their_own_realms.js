/*---
description: lumen value::props::iterator_result::tests::multiple_engines_keep_result_prototypes_in_their_own_realms
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
if (Object.getPrototypeOf([1].values().next()) !== Object.prototype) throw new Error('array result realm');if (Object.getPrototypeOf((function*(){yield 1;})().next()) !== Object.prototype) throw new Error('generator result realm');checkEval('passed', "passed");

;__ce.end(undefined);
