/*---
description: jint IteratorHelpersTests::JoinCoercesSeparatorBeforeReadingNext
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const effects = [];
const separator = { toString() { effects.push('toString'); return '&&'; } };
let n = 0;
const it = {
    get next() {
        effects.push('get next');
        return () => ++n <= 2 ? { done: false, value: n === 1 ? 'one' : 'two' } : { done: true };
    }
};
checkEval(Iterator.prototype.join.call(it, separator) + '|' + effects.join(','), "one&&two|toString,get next");

;__ce.end(undefined);
