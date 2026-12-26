/*---
description: jint ArrayTests::IteratorShouldBeConvertibleToArray
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Array.from(['hello', 'again'].values()).join(';')
;
checkEval(Array.from(new Map([['hello', 'world'], ['another', 'value']]).keys()).join(';'), "hello;another");

;__ce.end(undefined);
