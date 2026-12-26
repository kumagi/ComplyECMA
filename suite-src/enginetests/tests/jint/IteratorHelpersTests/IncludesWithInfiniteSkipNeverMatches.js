/*---
description: jint IteratorHelpersTests::IncludesWithInfiniteSkipNeverMatches
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let returnCalls = 0;
let count = 0;
const iter = {
    __proto__: Iterator.prototype,
    next() { return ++count < 4 ? { done: false, value: count } : { done: true }; },
    return() { returnCalls++; return {}; }
};

checkEval(JSON.stringify([iter.includes(1, Infinity), returnCalls, count]), "[false,0,4]");

;__ce.end(undefined);
