/*---
description: jint IteratorHelpersTests::WrapForValidIteratorNextHandsBackWhateverTheWrappedNextReturned
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const wrap = value => Iterator.from({ next: () => value });
const values = [undefined, null, 0, false, 'test', Symbol('')];
checkEval(JSON.stringify(values.map(v => wrap(v).next() === v)), "[true,true,true,true,true,true]");

;__ce.end(undefined);
