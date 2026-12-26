/*---
description: jint IteratorHelpersTests::IncludesValidationFailureClosesTheReceiverWithoutReadingNext
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let closed = 0;
const closable = () => ({
    __proto__: Iterator.prototype,
    get next() { throw new Error('next must not be read'); },
    return() { closed++; return {}; }
});

const raised = f => { try { f(); return 'no throw'; } catch (e) { return e.constructor.name; } };
const type = raised(() => closable().includes(0, NaN));
const range = raised(() => closable().includes(0, -1));
checkEval(JSON.stringify([type, range, closed]), "[\"TypeError\",\"RangeError\",2]");

;__ce.end(undefined);
