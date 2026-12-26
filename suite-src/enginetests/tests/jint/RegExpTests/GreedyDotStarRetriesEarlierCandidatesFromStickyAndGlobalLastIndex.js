/*---
description: jint RegExpTests::GreedyDotStarRetriesEarlierCandidatesFromStickyAndGlobalLastIndex
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var sticky = /.*ab/uy;
sticky.lastIndex = 1;
var m = sticky.exec("xabac");
checkEval(JSON.stringify([m.index, m[0], sticky.lastIndex, "abac\nabac".match(/.*ab/gu), "abac\nxyz\nabxab".match(/^.*ab/gmu)]), "[1,\"ab\",3,[\"ab\",\"ab\"],[\"ab\",\"abxab\"]]");

;__ce.end(undefined);
