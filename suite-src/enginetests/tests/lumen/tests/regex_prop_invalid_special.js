/*---
description: lumen tests::regex_prop_invalid_special
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/\p{ASCII_Hex_Digit}/u.test('F')
;
checkEval(/\p{Lowercase}/u.test('a'), "true");

;__ce.end(undefined);
