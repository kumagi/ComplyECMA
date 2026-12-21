/*---
description: lumen tests::regexp_u_mode_early_errors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String(/.(?=.)?/.test('ab'))
;
checkEval(String(/{/.test('{')), "true");
checkEval(String(/\q/.test('q')), "true");

;__ce.end(undefined);
