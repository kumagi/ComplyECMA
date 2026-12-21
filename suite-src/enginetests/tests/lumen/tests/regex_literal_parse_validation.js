/*---
description: lumen tests::regex_literal_parse_validation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/\p{L}+/u.test('abc')
;
checkEval(/a+/.test('aaa'), "true");

;__ce.end(undefined);
