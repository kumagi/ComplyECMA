/*---
description: jint StringTests::SubstitutionTailIsEmptyWhenTheMatchRunsPastTheEndOfTheString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var evil = new RegExp();
;
evil.exec = () => ({ 0: "1234567", length: 1, index: 0 });
;
checkEval('abc'.replace(evil, "$'"), "");
evil.exec = () => ({ 0: "x", length: 1, index: 3 });
;
checkEval('abc'.replace(evil, "$'"), "abc");
evil.exec = () => ({ 0: "x", length: 1, index: 2 });
;
checkEval('abc'.replace(evil, "$'"), "ab");
checkEval('abcd'.replace(evil, "$'"), "abdd");
checkEval('abcde'.replace(evil, "$'"), "abdede");

;__ce.end(undefined);
