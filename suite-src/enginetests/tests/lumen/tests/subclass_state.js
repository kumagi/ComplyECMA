/*---
description: lumen tests::subclass_state
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class M extends Map{}; new M([[1,2]]).get(1)
;
class S extends Set{}; var s=new S([3,4]); checkEval(s.has(3)+''+s.size, "true2");
class I extends Int8Array{}; var a=new I([5,6,7]); checkEval(a[1], "6");
class A extends Array{}; checkEval(new A(1,2,3).length, "3");

;__ce.end(undefined);
