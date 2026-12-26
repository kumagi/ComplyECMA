/*---
description: jint IteratorHelpersTests::JoinFormatsNullishValuesAsEmptyString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(['one', null, 'two', undefined, 'three'].values().join(), "one,,two,,three");

;__ce.end(undefined);
