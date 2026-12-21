/*---
description: lumen tests::split_limit_and_radix
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'a,b,c'.split(',',2).join('|')
;
checkEval('a,b,c'.split(',',0).length, "0");
checkEval('a,b,c,d'.split(',',2).join('|'), "a|b");
checkEval('abc'.split('',2).join('|'), "a|b");
checkEval('abc'.split(/(?:)/).length, "3");
checkEval('a,b,c'.split(',').length, "3");
checkEval((255).toString(16), "ff");
checkEval((3.5).toString(2), "11.1");
checkEval((0.5).toString(2), "0.1");
checkEval((NaN).toString(), "NaN");
checkEval((255).toString(2), "11111111");

;__ce.end(undefined);
