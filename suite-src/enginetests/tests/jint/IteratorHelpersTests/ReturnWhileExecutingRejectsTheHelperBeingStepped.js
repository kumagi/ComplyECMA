/*---
description: jint IteratorHelpersTests::ReturnWhileExecutingRejectsTheHelperBeingStepped
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const trace = [];
let i = 0;
const src = {
    __proto__: Iterator.prototype,
    next() { trace.push('next'); return { value: ++i, done: false }; },
    return(v) { trace.push('return'); return { value: v, done: true }; }
};
let inner;
inner = src.map(x => {
    try { inner.return(); trace.push('inner-return-ok'); }
    catch (e) { trace.push('inner-' + e.constructor.name); }
    return x;
});
const outer = inner.map(x => x);
trace.push('outer-next=' + JSON.stringify(outer.next()));
checkEval(JSON.stringify(trace), "[\"next\",\"inner-TypeError\",\"outer-next={\\\"value\\\":1,\\\"done\\\":false}\"]");

;__ce.end(undefined);
