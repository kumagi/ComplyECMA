/*---
description: jint ComputedPropertyKeyTests::StringAndNumberComputedKeysAreUnchanged
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify(Object.keys({ ['foo']: 1 }))
;
checkEval(({ ['foo']: 1 }).foo, "1");
checkEval(JSON.stringify(Object.keys({ [0]: 1 })), "[\"0\"]");
checkEval(({ [0]: 1 })[0], "1");
checkEval(JSON.stringify(Object.keys({ [1e21]: 1 })), "[\"1e+21\"]");
checkEval(JSON.stringify(Object.keys({ [1n]: 1 })), "[\"1\"]");
checkEval(JSON.stringify(Object.keys({ foo: 1, 0: 2, 'bar': 3 })), "[\"0\",\"foo\",\"bar\"]");

;__ce.end(undefined);
