/*---
description: lumen tests::uint8_setfrom
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=new Uint8Array(4); var r=a.setFromHex('41424344'); a.join(',')+'/'+r.written+','+r.read
;
var a=new Uint8Array(2); a.setFromHex('414243'); checkEval(a.join(','), "65,66");
var a=new Uint8Array(3); a.setFromBase64('SGk='); checkEval(a.join(','), "72,105,0");

;__ce.end(undefined);
