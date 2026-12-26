/*---
description: jint CompoundAssignmentTests::RightSideReassignmentOfAGlobalIsOverwritten
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = ''; s += 'x'; s += (s = 'z', 'a'); checkEval(s, "xa");

;__ce.end(undefined);
