/*---
description: lumen tests::private_name_no_escape
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class C { #x=5; m(){ return this.#\u0078 } }; new C().m()
;
var \u0041bc = 7; checkEval(Abc, "7");

;__ce.end(undefined);
