/*---
description: lumen tests::regex_group_name_validation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/(?<a>x)/u.test('x')
;
checkEval(/(?<$_a1>x)/u.test('x'), "true");
checkEval(/(?<\u0061b>x)/u.test('x'), "true");
checkEval(/(?<café>x)/u.test('x'), "true");

;__ce.end(undefined);
