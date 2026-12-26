/*---
description: jint OwnPropertyProbeTests::TypedArrayEnumerationIsUnchanged
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify(Object.keys(new Uint8Array([1,2,3])))
;
checkEval(JSON.stringify(Object.assign({}, new Uint8Array([1,2]))), "{\"0\":1,\"1\":2}");
checkEval(JSON.stringify(new Uint8Array([1,2])), "{\"0\":1,\"1\":2}");
checkEval(new Uint8Array([1,2]).hasOwnProperty(1), "true");
checkEval(new Uint8Array([1,2]).hasOwnProperty(2), "false");
checkEval(new Uint8Array([1,2]).propertyIsEnumerable(0), "true");
checkEval('1.5' in new Uint8Array([1,2]), "false");
checkEval('-0' in new Uint8Array([1,2]), "false");

;__ce.end(undefined);
