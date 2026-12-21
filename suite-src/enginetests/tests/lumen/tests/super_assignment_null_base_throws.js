/*---
description: lumen tests::super_assignment_null_base_throws
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var count=0;class C{static m(){super.x=(count+=1)}}Object.setPrototypeOf(C,null);var n='none';try{C.m()}catch(e){n=e.constructor.name}checkEval(n+':'+count, "TypeError:1");

;__ce.end(undefined);
