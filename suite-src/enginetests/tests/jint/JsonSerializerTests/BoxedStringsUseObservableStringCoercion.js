/*---
description: jint JsonSerializerTests::BoxedStringsUseObservableStringCoercion
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var value = new String("original");
value.toString = function () { return "overridden"; };
JSON.stringify(value);
;
var key = new String("a");
key.toString = function () { return "selected"; };
checkEval(JSON.stringify({ a: 1, selected: 2 }, [key]), "{\"selected\":2}");

;__ce.end(undefined);
