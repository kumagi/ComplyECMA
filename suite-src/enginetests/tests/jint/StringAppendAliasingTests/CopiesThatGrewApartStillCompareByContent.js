/*---
description: jint StringAppendAliasingTests::CopiesThatGrewApartStillCompareByContent
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = ['x']; a[0] += 'b'; var b = a.slice(); a[0] += 'c';
checkEval([b[0] === 'xb', a[0] === 'xbc', b[0] !== a[0], b[0] + 'c' === a[0], a[0].length, b[0].length].join(), "true,true,true,true,3,2");

;__ce.end(undefined);
