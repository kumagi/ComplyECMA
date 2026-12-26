/*---
description: jint StringTests::SplitEmptySeparatorAscii
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify('hello'.split(''))
;
checkEval('hello'.split('').length, "5");
checkEval(JSON.stringify('hello'.split('', 3)), "[\"h\",\"e\",\"l\"]");
checkEval(''.split('').length, "0");
checkEval('aba'.split('')[0] === 'a' && 'aba'.split('')[2] === 'a', "true");

;__ce.end(undefined);
