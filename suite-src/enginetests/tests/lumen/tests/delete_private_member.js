/*---
description: lumen tests::delete_private_member
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class C{ #x=1; m(){ return delete this.foo } }; new C().m()
;
var o={a:1}; delete o.a; checkEval(typeof o.a, "undefined");

;__ce.end(undefined);
