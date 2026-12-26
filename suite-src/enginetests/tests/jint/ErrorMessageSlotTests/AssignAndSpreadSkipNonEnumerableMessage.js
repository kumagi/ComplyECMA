/*---
description: jint ErrorMessageSlotTests::AssignAndSpreadSkipNonEnumerableMessage
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.assign({}, new Error('m')).message === undefined
;
checkEval(({ ...new Error('m') }).message === undefined, "true");

;__ce.end(undefined);
