/*---
description: lumen tests::date_toprimitive
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof (new Date(0) + new Date(0))
;
checkEval((new Date(0))[Symbol.toPrimitive]('number'), "0");
checkEval(typeof (new Date(0))[Symbol.toPrimitive]('string'), "string");
var d=new Date(0); checkEval((d - 0), "0");

;__ce.end(undefined);
