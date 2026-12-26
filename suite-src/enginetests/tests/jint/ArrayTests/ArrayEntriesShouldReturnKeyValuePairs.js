/*---
description: jint ArrayTests::ArrayEntriesShouldReturnKeyValuePairs
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Array.from(['hello', 'world'].entries()).join()
;
checkEval(Array.from(['hello', 'world'].entries()).join(';'), "0,hello;1,world");
checkEval(Array.from([,1,5,].entries()).join(';'), "0,;1,1;2,5");

;__ce.end(undefined);
