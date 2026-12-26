/*---
description: jint JsonSerializerTests::ReplacerArrayOverParsedShapedRecordsUsesPropertyListOrder
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = JSON.parse('[{"a":1,"b":2,"c":3},{"a":4,"b":5,"c":6}]');
checkEval(JSON.stringify(a, ["b", "a"]) === '[{"b":2,"a":1},{"b":5,"a":4}]', "true");

;__ce.end(undefined);
