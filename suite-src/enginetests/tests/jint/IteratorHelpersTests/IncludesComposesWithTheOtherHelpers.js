/*---
description: jint IteratorHelpersTests::IncludesComposesWithTheOtherHelpers
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify([
    [1, 2, 3, 4, 5].values().map(x => x * 2).includes(6),
    [1, 2, 3, 4, 5].values().drop(3).includes(1),
    [1, 2, 3, 4, 5].values().filter(x => x % 2 === 0).includes(4)
]), "[true,false,true]");

;__ce.end(undefined);
