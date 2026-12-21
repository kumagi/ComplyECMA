/*---
description: lumen tests::regexp_flags_getter_generic
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/abc/gi.flags
;
checkEval(/x/dgimsy.flags, "dgimsy");
checkEval(Object.getOwnPropertyDescriptor(RegExp.prototype,'flags').get.call({global:true, sticky:true, hasIndices:true}), "dgy");
checkEval(RegExp.prototype.flags, "");

;__ce.end(undefined);
