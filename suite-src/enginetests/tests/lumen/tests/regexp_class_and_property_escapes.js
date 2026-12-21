/*---
description: lumen tests::regexp_class_and_property_escapes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String(/[]/.test('a'))
;
checkEval(String(/[^]/.test('a')), "true");
checkEval(String(/[]a/.test('\0a\0a')), "false");
checkEval(String(/x[]]y/.test('x]y')), "false");
checkEval(String(/\p{Any}/u.test('a')), "true");
checkEval(String(/\p{ASCII}/u.test('a')), "true");
checkEval(String(/\p{Assigned}/u.test('a')), "true");
checkEval(String(/\P{Assigned}/u.test('\u{378}')), "true");
checkEval(String(/\p{gc=Lu}/u.test('A')), "true");
checkEval(String(/\p{Script=Latin}/u.test('a')), "true");

;__ce.end(undefined);
