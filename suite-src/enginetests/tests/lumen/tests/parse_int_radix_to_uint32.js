/*---
description: lumen tests::parse_int_radix_to_uint32
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String(parseInt('11', Infinity))
;
checkEval(String(parseInt('11', 4294967298)), "3");
checkEval(String(parseInt('11', -4294967294)), "3");
checkEval(String(parseInt('11', 1)), "NaN");

;__ce.end(undefined);
