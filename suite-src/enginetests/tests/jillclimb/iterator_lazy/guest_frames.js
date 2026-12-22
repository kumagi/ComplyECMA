/*---
description: jillclimb iterator_lazy::guest_frames
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let it = [1].values();\nfor (let n = 0; n < 80; n++) it = it.map(x => x + 1);\ntry {\n  it.next().value === 81 && it.return().done;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
