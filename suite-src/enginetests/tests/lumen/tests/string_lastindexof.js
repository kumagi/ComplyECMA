/*---
description: lumen tests::string_lastindexof
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'abcabc'.lastIndexOf('b')
;
checkEval('abcabc'.lastIndexOf('b',3), "1");
checkEval('abcabc'.lastIndexOf('x'), "-1");
checkEval('canal'.lastIndexOf('a'), "3");
checkEval('hello'.lastIndexOf(''), "5");
checkEval('ABC'.toLocaleLowerCase(), "abc");
checkEval('abc'.toLocaleUpperCase(), "ABC");
checkEval('abab'.lastIndexOf('ab'), "2");

;__ce.end(undefined);
