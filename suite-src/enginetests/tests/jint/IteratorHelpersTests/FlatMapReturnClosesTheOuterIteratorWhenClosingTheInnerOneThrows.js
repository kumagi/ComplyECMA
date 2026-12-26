/*---
description: jint IteratorHelpersTests::FlatMapReturnClosesTheOuterIteratorWhenClosingTheInnerOneThrows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const log = [];
const outer = {
    __proto__: Iterator.prototype,
    next: () => ({ done: false, value: 1 }),
    return() { log.push('outer'); throw new Error('from outer'); },
};
const inner = {
    next: () => ({ done: false, value: 2 }),
    return() { log.push('inner'); throw new Error('from inner'); },
};
const helper = outer.flatMap(() => inner);
helper.next();
try { helper.return(); } catch (e) { log.push(e.message); }
log.push(helper.next().done, helper.return().done);
checkEval(log.join(), "inner,outer,from inner,true,true");

;__ce.end(undefined);
