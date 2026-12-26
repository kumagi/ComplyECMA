/*---
description: jint ArgumentListMaxArraySizeTests::AListOfExactlyTheLimitIsAllowed_2
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Reflect.ownKeys(new Proxy({}, { ownKeys: () => ({ length: 4, 0: 'a', 1: 'b', 2: 'c', 3: 'd' }) })).length, "4");

;__ce.end(undefined);
