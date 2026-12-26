/*---
description: jint IteratorHelpersTests::IncludesClosesOnAMatchButNotOnExhaustion
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let closed = 0;
const source = () => ({
    __proto__: Iterator.prototype,
    i: 0,
    next() { return this.i < 3 ? { done: false, value: this.i++ } : { done: true }; },
    return() { closed++; return {}; }
});

const matched = source().includes(1);
const afterMatch = closed;
const missed = source().includes(99);
checkEval(JSON.stringify([matched, afterMatch, missed, closed]), "[true,1,false,1]");

;__ce.end(undefined);
