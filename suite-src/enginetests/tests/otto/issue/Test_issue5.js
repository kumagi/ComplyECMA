/*---
description: otto issue::Test_issue5
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'abc' === 'def'
;
checkEval('\t' === '\r', "false");

;__ce.end(undefined);
