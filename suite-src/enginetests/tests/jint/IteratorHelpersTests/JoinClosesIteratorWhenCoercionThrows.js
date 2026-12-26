/*---
description: jint IteratorHelpersTests::JoinClosesIteratorWhenCoercionThrows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const throwy = { toString() { throw new Error('nope'); } };
function makeIterator(value) {
    return {
        closed: false,
        next() { return this.done ? { done: true } : (this.done = true, { done: false, value }); },
        return() { this.closed = true; }
    };
}

const onSeparator = makeIterator('x');
try { Iterator.prototype.join.call(onSeparator, throwy); } catch { }

const onContents = makeIterator(throwy);
try { Iterator.prototype.join.call(onContents); } catch { }

// an iterator that simply runs out must NOT be closed
const onExhaustion = makeIterator('x');
Iterator.prototype.join.call(onExhaustion);

checkEval(JSON.stringify([onSeparator.closed, onContents.closed, onExhaustion.closed]), "[true,true,false]");

;__ce.end(undefined);
