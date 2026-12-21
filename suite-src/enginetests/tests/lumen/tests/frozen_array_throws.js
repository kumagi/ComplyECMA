/*---
description: lumen tests::frozen_array_throws
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=Object.freeze([1,2]); try{a.push(3)}catch(e){} a.length
;
var a=[1,2]; a.push(3); checkEval(a.join(','), "1,2,3");
var a=[1,2,3]; a.length=1; checkEval(a.join(','), "1");

;__ce.end(undefined);
