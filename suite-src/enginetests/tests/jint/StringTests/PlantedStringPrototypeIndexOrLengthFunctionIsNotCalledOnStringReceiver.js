/*---
description: jint StringTests::PlantedStringPrototypeIndexOrLengthFunctionIsNotCalledOnStringReceiver
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

String.prototype['0'] = function () { return 'planted'; };
var s = 'abc';
var ownChar = s['0'];
var error = 'none';
try { s['0'](); } catch (e) { error = (e instanceof TypeError) ? 'TypeError' : 'other'; }
delete String.prototype['0'];
checkEval(ownChar + '|' + error, "a|TypeError");


;__ce.end(undefined);
