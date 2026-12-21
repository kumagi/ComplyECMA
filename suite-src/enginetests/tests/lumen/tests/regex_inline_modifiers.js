/*---
description: lumen tests::regex_inline_modifiers
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/(?i:a)b/.test('Ab')
;
checkEval(/(?i:a)b/.test('AB'), "false");
checkEval(/a(?i:b)c/.test('aBc'), "true");
checkEval(/(?-i:a)/i.test('A'), "false");
checkEval(/(?-i:a)b/i.test('aB'), "true");
checkEval(/(?m:^b)/.test('a\nb'), "true");
checkEval(/(?s:.)/.test('\n'), "true");
checkEval(/(?i:[a-z])/.test('Q'), "true");
checkEval(/(?i:a+)A/.test('AAA'), "true");
checkEval(/(?i:a+)a/.test('AAA'), "false");

;__ce.end(undefined);
