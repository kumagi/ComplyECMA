/*---
description: jillclimb shared_effect::restored_grants_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  if (join() !== block) throw 1;\n  xor ? Atomics.xor(cells, 0, 3) : Atomics.add(cells, 0, 7);\n} catch (e) {\n  -1;\n}\n"), "-1");

;__ce.end(undefined);
