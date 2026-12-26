/*---
description: jint FastCallLaneTests::EndsWithTreatsAnExplicitUndefinedEndPositionAsTheStringLength
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'abc'.endsWith('c', undefined)
;
checkEval('abc'.endsWith('c'), "true");
checkEval('abc'.endsWith('b', undefined), "false");
checkEval('abc'.endsWith('b', 2), "true");
checkEval('abc'.endsWith('c', 0), "false");
checkEval('abc'.endsWith('c', null), "false");
checkEval('abc'.endsWith('', null), "true");

;__ce.end(undefined);
