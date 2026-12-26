/*---
description: jint RegExpLastIndexTests::EmptyPatternExecIncludesMatchIndices
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify(/(?:)/d.exec('a').indices), "[[0,0]]");

;__ce.end(undefined);
