/*---
description: jint ArrayTests::HoleReadHonorsIndexGetterOnArrayItself
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1, 2, 3];
Object.defineProperty(a, '5', { get: function () { return 'got'; } });
checkEval([a[5], 5 in a, a[7] === undefined].join(','), "got,true,true");

;__ce.end(undefined);
