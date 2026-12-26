/*---
description: jint ArrayTests::HoleReadWalksCustomPrototypeChain
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var proto = { 1: 'inherited' };
var a = [0];
a.length = 3;
Object.setPrototypeOf(a, proto);
checkEval([a[1], 1 in a, a[2] === undefined, 2 in a].join(','), "inherited,true,true,false");

;__ce.end(undefined);
