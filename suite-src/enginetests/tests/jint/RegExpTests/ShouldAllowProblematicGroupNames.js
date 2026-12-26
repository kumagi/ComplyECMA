/*---
description: jint RegExpTests::ShouldAllowProblematicGroupNames
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'abc'.match(/(?<$group>b)/)
;
checkEval('abc'.replace(/(?<$group>b)/g, '-$<$group>-'), "a-b-c");

;__ce.end(undefined);
