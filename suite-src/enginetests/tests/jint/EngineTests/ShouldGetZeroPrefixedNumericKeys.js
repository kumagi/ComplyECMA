/*---
description: jint EngineTests::ShouldGetZeroPrefixedNumericKeys
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const testObj = { '02100' : true };
;
checkEval(Object.keys(testObj).length, "1");
checkEval(JSON.stringify(Object.getOwnPropertyNames(testObj)), "[\"02100\"]");

;__ce.end(undefined);
