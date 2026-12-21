/*---
description: lumen tests::regex_huge_counts
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/a{99999999999999999999}/.test('')
;
checkEval(/a{99999999999999999999}/.test('aaa'), "false");
checkEval(/a{1,99999999999999999999}/.exec('aaaa')[0], "aaaa");
checkEval(/a{2,99999999999999999999}/.exec('aaaa')[0], "aaaa");

;__ce.end(undefined);
