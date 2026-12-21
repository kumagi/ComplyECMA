/*---
description: lumen tests::regexp_u_surrogates_and_case_mapping
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String(/\uD834\uDF06/u.test('𝌆'))
;
checkEval(String(/[\uD834\uDF06]/u.test('𝌆')), "true");
checkEval(String(/\u212a/i.test('K')), "false");
checkEval(String(/\u212a/iu.test('K')), "true");
checkEval(String(/k/iu.test('K')), "true");
checkEval(String(/K/i.test('k')), "true");

;__ce.end(undefined);
