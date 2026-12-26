/*---
description: jint IteratorHelpersTests::ReturnBeforeTheFirstNextClosesTheUnderlyingIterator
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const trace = [];
const src = {
    __proto__: Iterator.prototype,
    next() { trace.push('next'); return { value: 1, done: false }; },
    return(v) { trace.push('return'); return { value: v, done: true }; }
};
const h = src.map(x => x);
trace.push('return=' + JSON.stringify(h.return()));
trace.push('next=' + JSON.stringify(h.next()));
trace.push('return2=' + JSON.stringify(h.return()));
checkEval(JSON.stringify(trace), "[\"return\",\"return={\\\"done\\\":true}\",\"next={\\\"done\\\":true}\",\"return2={\\\"done\\\":true}\"]");

;__ce.end(undefined);
