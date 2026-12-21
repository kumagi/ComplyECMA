/*---
description: lumen tests::regex_prop_syntax
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/\p{Letter}/u.test('a')
;
checkEval(/\p{General_Category=Letter}/u.test('a'), "true");
checkEval(/[a-z]/u.test('m'), "true");
checkEval(/[\d]/.test('5'), "true");
checkEval(/[\d-a]/.test('-'), "true");

;__ce.end(undefined);
