/*---
description: jint ArrayPrototypeLengthWriteTests::TheReportedScriptLeavesNoElementBehind
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Array.prototype[1] = 'inherited';
Array.prototype.length = 0;
checkEval([1 in Array.prototype, Array.prototype.length, [, ,][1]].join(), "false,0,");

;__ce.end(undefined);
