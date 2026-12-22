/*---
description: jillclimb atomic_commit::repeated_conflicts_discard_provisional_integers
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var v = {\n  valueOf() {\n    trace++;\n    return true;\n  },\n};\ntry {\n  var prior = Atomics.xor(u, 0, v);\n  prior;\n} catch (_) {\n  0;\n}\n"), "0");

;__ce.end(undefined);
