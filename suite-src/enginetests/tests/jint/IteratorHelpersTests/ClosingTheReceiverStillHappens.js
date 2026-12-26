/*---
description: jint IteratorHelpersTests::ClosingTheReceiverStillHappens
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let closed = 0;
const closable = {
    __proto__: Iterator.prototype,
    get next() { throw new Error('next must not be read'); },
    return() { closed++; return {}; }
};

try { closable.map(); } catch { }
try { closable.take(NaN); } catch { }
checkEval(closed, "2");

;__ce.end(undefined);
