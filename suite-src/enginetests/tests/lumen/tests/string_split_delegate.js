/*---
description: lumen tests::string_split_delegate
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'a,b,c'.split(',').join('|')
;
checkEval('a1b2c'.split(/[0-9]/).join('|'), "a|b|c");
checkEval('x'.split({[Symbol.split](s){return ['S']}})[0], "S");
checkEval('abc'.split('').join('-'), "a-b-c");

;__ce.end(undefined);
