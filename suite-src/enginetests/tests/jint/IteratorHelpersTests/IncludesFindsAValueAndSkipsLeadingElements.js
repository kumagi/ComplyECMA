/*---
description: jint IteratorHelpersTests::IncludesFindsAValueAndSkipsLeadingElements
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* gen() { yield 1; yield 2; yield 3; }
checkEval(JSON.stringify([
    gen().includes(2),
    gen().includes(9),
    gen().includes(1),
    gen().includes(1, 1),
    gen().includes(3, 2),
    gen().includes(3, 3)
]), "[true,false,true,false,true,false]");

;__ce.end(undefined);
