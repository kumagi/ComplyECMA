/*---
description: jint IteratorHelpersTests::WrapForValidIteratorNextDoesNotReadDoneOffTheResult
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const reads = [];
const step = { get done() { reads.push('done'); return true; }, get value() { reads.push('value'); return 1; } };
const wrapped = Iterator.from({ next: () => step });
const returned = wrapped.next();
checkEval(JSON.stringify([returned === step, reads]), "[true,[]]");

;__ce.end(undefined);
