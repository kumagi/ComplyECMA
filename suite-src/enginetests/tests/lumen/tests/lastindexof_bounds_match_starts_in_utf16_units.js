/*---
description: lumen tests::lastindexof_bounds_match_starts_in_utf16_units
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'aaaa'.lastIndexOf('aa', 1.9)
;
checkEval('ababa'.lastIndexOf('aba', NaN), "2");
checkEval('abc'.lastIndexOf('', -Infinity), "0");
checkEval('abc'.lastIndexOf('é', Infinity), "-1");
checkEval('😀😀'.lastIndexOf('😀', 1), "0");
checkEval('😀😀'.lastIndexOf('\ude00', 2), "1");
checkEval('😀'.lastIndexOf('', 1), "1");
checkEval('😀'.lastIndexOf('😀😀'), "-1");
var log=''; checkEval('abc'.lastIndexOf({toString(){log+='s';return 'b'}}, {valueOf(){log+='p';return 1}}) + log, "1sp");

;__ce.end(undefined);
