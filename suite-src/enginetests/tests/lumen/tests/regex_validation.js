/*---
description: lumen tests::regex_validation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/(?=a)*/.test('a')
;
checkEval(/a+b*/.test('aab'), "true");
checkEval(/a{2,3}/.test('aa'), "true");
checkEval(/[a-z]/.test('m'), "true");
checkEval(/a+?/.test('a'), "true");
checkEval(/a{1,2}?/.source, "a{1,2}?");
checkEval(/[*+?]/.test('*'), "true");
checkEval(/\*/.test('*'), "true");

;__ce.end(undefined);
