/*---
description: lumen tests::regexp_group_name_surrogate_escapes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String(/(?<a\uD801\uDCA4>.)/u.test('a'))
;
checkEval(String(/(?<\u0041>.)/u.exec('x').groups.A), "x");
checkEval(String(/(?<a\u{104A4}>.)/u.test('a')), "true");

;__ce.end(undefined);
