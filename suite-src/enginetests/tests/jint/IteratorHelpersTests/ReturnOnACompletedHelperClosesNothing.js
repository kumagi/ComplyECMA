/*---
description: jint IteratorHelpersTests::ReturnOnACompletedHelperClosesNothing
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const trace = [];
let innerCount = 0;
const inner = {
    next() { trace.push('inner-next'); if (++innerCount > 1) { throw new RangeError('inner boom'); } return { value: 'a', done: false }; },
    return(v) { trace.push('inner-return'); return { value: v, done: true }; },
    [Symbol.iterator]() { return this; }
};
const outer = {
    __proto__: Iterator.prototype,
    next() { trace.push('outer-next'); return { value: inner, done: false }; },
    return(v) { trace.push('outer-return'); return { value: v, done: true }; }
};
const h = outer.flatMap(x => x);
trace.push('next1=' + JSON.stringify(h.next()));
try { h.next(); } catch (e) { trace.push('next2-' + e.constructor.name); }
trace.push('return=' + JSON.stringify(h.return()));
trace.push('return2=' + JSON.stringify(h.return()));
checkEval(JSON.stringify(trace), "[\"outer-next\",\"inner-next\",\"next1={\\\"value\\\":\\\"a\\\",\\\"done\\\":false}\",\"inner-next\",\"outer-return\",\"next2-RangeError\",\"return={\\\"done\\\":true}\",\"return2={\\\"done\\\":true}\"]");

;__ce.end(undefined);
