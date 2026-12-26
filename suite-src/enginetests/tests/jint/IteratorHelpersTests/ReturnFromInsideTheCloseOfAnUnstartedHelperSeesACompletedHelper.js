/*---
description: jint IteratorHelpersTests::ReturnFromInsideTheCloseOfAnUnstartedHelperSeesACompletedHelper
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const trace = [];
let h;
const src = {
    __proto__: Iterator.prototype,
    next() { trace.push('next'); return { value: 1, done: false }; },
    return(v) {
        trace.push('src-return');
        try { trace.push('nested=' + JSON.stringify(h.return())); }
        catch (e) { trace.push('nested-' + e.constructor.name); }
        return { value: v, done: true };
    }
};
h = src.map(x => x);
trace.push('outer-return=' + JSON.stringify(h.return()));
checkEval(JSON.stringify(trace), "[\"src-return\",\"nested={\\\"done\\\":true}\",\"outer-return={\\\"done\\\":true}\"]");

;__ce.end(undefined);
